import { randomInt } from 'node:crypto';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateOrderCode() {
    let code = '';
    for (let i = 0; i < 6; i++) code += CHARS[randomInt(CHARS.length)];
    return `ABT-${code}`;
}