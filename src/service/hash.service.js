import bcrypt from 'bcrypt'

export const hashService = {};
const SALT_ROUNDS = 12

hashService.hash = (plain) => bcrypt.hash(plain, SALT_ROUNDS)
hashService.compare = (plain, hashed) => bcrypt.compare(plain, hashed)