import http from 'k6/http';

export function login(baseUrl, email, password) {
  const payload = JSON.stringify({ email, password });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  const res = http.post(`${baseUrl}/api/users/login`, payload, params);

  return res.json('token');
}
