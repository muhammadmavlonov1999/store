import {compare, hash} from "bcrypt";

export function hashValue(value: string): Promise<string> {
  return hash(value, 10);
}

export function validateValue(value: string, hashedValue: string): Promise<boolean> {
  return compare(value, hashedValue);
}
