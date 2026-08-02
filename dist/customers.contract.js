"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customersContract = exports.customerDetailsSchema = exports.customerSchema = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.customerSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string(),
    email: zod_1.z.string().nullable(),
    phoneNumber: zod_1.z.string(),
    totalOrders: zod_1.z.number(),
    totalSpent: zod_1.z.number(),
    createdAt: zod_1.z.string(),
});
exports.customerDetailsSchema = exports.customerSchema.extend({
    orders: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        totalAmount: zod_1.z.number(),
        status: zod_1.z.string(),
        createdAt: zod_1.z.string(),
    })),
});
exports.customersContract = c.router({
    getCustomers: {
        method: "GET",
        path: "/customers",
        query: zod_1.z.object({
            search: zod_1.z.string().optional(),
        }),
        responses: {
            200: zod_1.z.array(exports.customerSchema),
        },
    },
    getCustomerById: {
        method: "GET",
        path: "/customers/:id",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        responses: {
            200: zod_1.z.object({
                id: zod_1.z.string(),
                name: zod_1.z.string(),
                phoneNumber: zod_1.z.string(),
                email: zod_1.z.string().nullable(),
                totalOrders: zod_1.z.number(),
                totalSpent: zod_1.z.number(),
                orders: zod_1.z.array(zod_1.z.object({
                    id: zod_1.z.string(),
                    totalAmount: zod_1.z.number(),
                    status: zod_1.z.string(),
                    createdAt: zod_1.z.string(),
                })),
            }),
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
});
