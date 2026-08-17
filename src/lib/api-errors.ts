import axios from 'axios';

export function isApiNotFound(error: unknown) {
  return axios.isAxiosError(error) && error.response?.status === 404;
}

export function shouldRetryApiQuery(failureCount: number, error: unknown) {
  return !isApiNotFound(error) && failureCount < 1;
}
