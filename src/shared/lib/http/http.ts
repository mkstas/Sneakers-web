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

  const response = await fetch(`http://127.0.0.1:8080/api/v1/${path}`, {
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

  return (await response.json()) as T;
};
