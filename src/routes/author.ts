import {Hono} from "hono";
import {sValidator} from "@hono/standard-validator";
import {z} from "zod";

const app = new Hono();
const createAuthorSchema = z.object({
    name: z.string().min(1),
    birthday: z.coerce.date().optional()
});
const updateAuthorSchema = z.object({
    name: z.string().min(1).optional(),
    birthday: z.coerce.date().nullable().optional()
});
type Author = z.infer<typeof createAuthorSchema | typeof updateAuthorSchema> & {id: string};

let authors: Author[] = [
    {
        id: "1",
        name: "John Doe",
        birthday: new Date()
    },
    {
        id: "2",
        name: "Jane Doe",
        birthday: new Date()
    }
];
app.get("/", (c) => {
    return c.json(authors);
});

app.get("/:id", (c) => {
    const id = c.req.param("id");
    const author = authors.find((a) => a.id === id);
    if (author == null) {
        return c.json({error: "Author not found"}, 404);
    }
    return c.json(author);
});

app.post("/", sValidator("json", createAuthorSchema), (c) => {
    const data = c.req.valid("json");
    const author = {id: crypto.randomUUID(), ...data};
    authors.push(author);
    return c.json(author, 201);
});
app.put("/:id", sValidator("json", updateAuthorSchema), (c) => {
    const id = c.req.param("id");
    const data = c.req.valid("json");
    const author = authors.find((a) => a.id === id);
    if (author == null) {
        return c.json({error: "Author not found"}, 404);
    }
    if (data.name !== undefined) {
        author.name = data.name;
    }
    if (data.birthday !== undefined) {
        author.birthday = data.birthday ?? undefined;
    }

    return c.json(author);
});

app.delete("/:id", (c) => {
    const id = c.req.param("id");
    const exists = authors.some((a) => a.id === id);
    if (!exists) {
        return c.json({error: "Author not found"}, 404);
    }
    authors = authors.filter((a) => a.id !== id);
    return c.body(null, 204);
});

export default app;
