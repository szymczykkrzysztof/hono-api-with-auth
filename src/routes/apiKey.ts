import {Hono} from "hono";
import {jwt} from "hono/jwt";
import {env} from "../data/env.ts";
import {db} from "../db/db.ts";

type JwtEnv = {
    Variables: {
        jwtPayload: {sub: string; email: string; exp: number};
    };
};

const app = new Hono<JwtEnv>();
app.use(jwt({secret: env.JWT_SECRET, alg: "HS512"}));
app.get("/", async (c) => {
    const {sub: userId} = c.var.jwtPayload;
    const keys = await db.query.ApiKeyTable.findMany({
        where: {userId},
        columns: {
            id: true,
            name: true,
            keyPrefix: true,
            createdAt: true
        }
    });
    return c.json(keys);
});

export default app;
