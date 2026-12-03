import {createHash, randomBytes, scrypt, timingSafeEqual} from "node:crypto";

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

export function generateApiKey() {
    const raw = randomBytes(32).toString("base64");
    const hash = createHash("sha256").update(raw).digest("hex");
    const prefix = raw.slice(0, 8);

    return {raw, hash, prefix};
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
