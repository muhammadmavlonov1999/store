export interface Config {
  jwt: JWTConfig;
}

export interface JWTConfig {
  accessTokenSecret: string;
  accessTokenExpiration: number;
  refreshTokenSecret: string;
  refreshTokenExpiration: number;
}
