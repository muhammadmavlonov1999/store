export interface RegisterUser {
  email: string;
  password: string;
  firstName: string;
  lastName?: string;
  avatar?: string;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
  userId: number;
}
