"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authContract = exports.loginResponseSchema = exports.adminSchema = exports.loginRequestSchema = exports.adminRoleSchema = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.adminRoleSchema = zod_1.z.enum([
    "SUPER_ADMIN",
    "ADMIN",
]);
exports.loginRequestSchema = zod_1.z.object({
    username: zod_1.z.string().min(3),
    password: zod_1.z.string().min(6),
});
exports.adminSchema = zod_1.z.object({
    id: zod_1.z.string(),
    username: zod_1.z.string(),
    email: zod_1.z.string().email(),
    role: exports.adminRoleSchema,
});
exports.loginResponseSchema = zod_1.z.object({
    token: zod_1.z.string(),
    admin: exports.adminSchema,
});
exports.authContract = c.router({
    login: {
        method: "POST",
        path: "/auth/login",
        body: exports.loginRequestSchema,
        responses: {
            200: exports.loginResponseSchema,
            401: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
    me: {
        method: "GET",
        path: "/auth/me",
        headers: zod_1.z.object({
            authorization: zod_1.z.string(),
        }),
        responses: {
            200: exports.adminSchema,
            401: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
});
