import {randomBytes, scrypt, timingSafeEqual} from "node:crypto";

export async function hashPassword(password: string) {
    const salt = randomBytes(16).toString("hex");
    const hash = await scryptAsync(password, salt);

    return `${salt}:${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, storedHash: string) {
    const [salt, hashHex] = storedHash.split(":");
    const stored = Buffer.from(hashHex, "hex");
    const derived = await scryptAsync(password, salt);

    return timingSafeEqual(stored, derived);
}

async function scryptAsync(password: string, salt: string) {
    return new Promise<Buffer<ArrayBuffer>>((resolve, reject) => {
        scrypt(password, salt, 64, (err, deriverKey) => {
            if (err) {
                return reject(err);
            }
            resolve(deriverKey);
        });
    });
}
