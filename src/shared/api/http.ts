import { API_URL } from '@/shared/config';

type HttpOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

export class HttpError {
  readonly status: number;
  readonly errors: unknown[];

  constructor(status: number, errors: unknown[]) {
    this.status = status;
    this.errors = errors;
  }
}

export const http = async <T>(path: string, options: HttpOptions = {}): Promise<T> => {
  const { body, headers, ...rest } = options;

  const response = await fetch(`${API_URL}/${path}`, {
    ...rest,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    credentials: 'include',
    body: body !== undefined ? JSON.stringify(body) : null,
  });

  if (!response.ok) {
    throw new HttpError(response.status, [
      ...(await response
        .json()
        .then(p => p.errors)
        .catch(() => [])),
    ]);
  }

  const text = await response.text();

  return text ? (JSON.parse(text) as T) : (undefined as T);
};
