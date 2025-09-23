import type { Config } from './config.interface';

const config: Config = {
  jwt: {
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
    accessTokenExpiration: 1800, // 30 minutes,
    refreshTokenSecret: process.env.REFRESH_TOKEN_SECRET,
    refreshTokenExpiration: 604800000, // 7 days
  }
};

export default (): Config => config;
