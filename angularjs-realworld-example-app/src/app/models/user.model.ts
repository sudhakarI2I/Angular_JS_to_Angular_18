/**
 * User Model - Migration from AngularJS
 * Represents user data structure from the API
 */
export interface User {
  email: string;
  token: string;
  username: string;
  bio?: string;
  image?: string;
}

export interface UserResponse {
  user: User;
}

export interface UserCredentials {
  email: string;
  password: string;
  username?: string; // Required for registration
}

