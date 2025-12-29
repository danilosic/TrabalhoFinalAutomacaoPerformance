import http from 'k6/http';
import { check, group } from 'k6';
import { Trend } from 'k6/metrics';
import { Faker } from "k6/x/faker";

let faker = new Faker();

import { registerUser } from '../helpers/users.js';
import { login } from '../helpers/auth.js';

const users = JSON.parse(open('../data/users.json'));

// Trend (métrica customizada)
const registerTrend = new Trend('register_user_duration');

// Variável de ambiente
const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';

// Stages + Thresholds
export const options = {
  stages: [
    { duration: '10s', target: 5 },
    { duration: '20s', target: 10 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],
    register_user_duration: ['avg<400'],
  },
};

export default function () {
  // Data-driven (usuário por iteração)
  let user = users[__VU % users.length];

  group('Cadastro de usuário', () => {
    const email = faker.person.email();

    const payload = JSON.stringify({
      name: user.name,
      email: email,
      password: user.password,
    });

    const params = {
      headers: { 'Content-Type': 'application/json' },
    };

    const res = registerUser(BASE_URL, payload, params);

    registerTrend.add(res.timings.duration);

    check(res, {
      'status é 201 ou 200': (r) => r.status === 201 || r.status === 200,
      'retornou body': (r) => r.body !== '',
    });

    // Reaproveitamento da resposta + token
    group('Login com usuário criado', () => {
      const token = login(BASE_URL, email, user.password);

      check(token, {
        'token foi retornado': (t) => t !== undefined && t !== null,
      });

      // Exemplo de uso do token
      http.get(`${BASE_URL}/api/users/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    });
  });
}
