import http from 'k6/http';

export function registerUser(baseUrl, payload, headers) {
  return http.post(`${baseUrl}/api/users/register`, payload, headers);
}
