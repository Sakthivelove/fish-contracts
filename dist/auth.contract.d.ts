import { z } from "zod";
export declare const adminRoleSchema: z.ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
export declare const loginRequestSchema: z.ZodObject<{
    username: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    username: string;
    password: string;
}, {
    username: string;
    password: string;
}>;
export declare const adminSchema: z.ZodObject<{
    id: z.ZodString;
    username: z.ZodString;
    email: z.ZodString;
    role: z.ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
}, "strip", z.ZodTypeAny, {
    username: string;
    id: string;
    email: string;
    role: "SUPER_ADMIN" | "ADMIN";
}, {
    username: string;
    id: string;
    email: string;
    role: "SUPER_ADMIN" | "ADMIN";
}>;
export declare const loginResponseSchema: z.ZodObject<{
    token: z.ZodString;
    admin: z.ZodObject<{
        id: z.ZodString;
        username: z.ZodString;
        email: z.ZodString;
        role: z.ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
    }, "strip", z.ZodTypeAny, {
        username: string;
        id: string;
        email: string;
        role: "SUPER_ADMIN" | "ADMIN";
    }, {
        username: string;
        id: string;
        email: string;
        role: "SUPER_ADMIN" | "ADMIN";
    }>;
}, "strip", z.ZodTypeAny, {
    token: string;
    admin: {
        username: string;
        id: string;
        email: string;
        role: "SUPER_ADMIN" | "ADMIN";
    };
}, {
    token: string;
    admin: {
        username: string;
        id: string;
        email: string;
        role: "SUPER_ADMIN" | "ADMIN";
    };
}>;
export declare const authContract: {
    login: {
        method: "POST";
        body: z.ZodObject<{
            username: z.ZodString;
            password: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            username: string;
            password: string;
        }, {
            username: string;
            password: string;
        }>;
        path: "/auth/login";
        responses: {
            200: z.ZodObject<{
                token: z.ZodString;
                admin: z.ZodObject<{
                    id: z.ZodString;
                    username: z.ZodString;
                    email: z.ZodString;
                    role: z.ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
                }, "strip", z.ZodTypeAny, {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                }, {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                }>;
            }, "strip", z.ZodTypeAny, {
                token: string;
                admin: {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                };
            }, {
                token: string;
                admin: {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                };
            }>;
            401: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    me: {
        method: "GET";
        path: "/auth/me";
        headers: z.ZodObject<{
            authorization: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            authorization: string;
        }, {
            authorization: string;
        }>;
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                username: z.ZodString;
                email: z.ZodString;
                role: z.ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
            }, "strip", z.ZodTypeAny, {
                username: string;
                id: string;
                email: string;
                role: "SUPER_ADMIN" | "ADMIN";
            }, {
                username: string;
                id: string;
                email: string;
                role: "SUPER_ADMIN" | "ADMIN";
            }>;
            401: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
};
