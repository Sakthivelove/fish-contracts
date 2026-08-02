"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productsContract = exports.updateProductSchema = exports.createProductSchema = exports.productSchema = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.productSchema = zod_1.z.object({
    id: zod_1.z.string(),
    name: zod_1.z.string().nullable(),
    tamilName: zod_1.z.string(),
    description: zod_1.z.string().nullable(),
    pricePerKg: zod_1.z.number(),
    imageUrl: zod_1.z.string(),
    category: zod_1.z.string(),
    stockQuantityGrams: zod_1.z.number(),
    isActive: zod_1.z.boolean(),
    createdAt: zod_1.z.string(),
});
exports.createProductSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).nullable(),
    tamilName: zod_1.z.string().min(2),
    description: zod_1.z.string(),
    pricePerKg: zod_1.z.number().positive(),
    imageUrl: zod_1.z.string().url(),
    category: zod_1.z.string(),
    stockQuantityGrams: zod_1.z.number().min(0),
});
exports.updateProductSchema = exports.createProductSchema
    .partial()
    .extend({
    isActive: zod_1.z.boolean().optional(),
});
;
exports.productsContract = c.router({
    getProducts: {
        method: "GET",
        path: "/products",
        query: zod_1.z.object({
            search: zod_1.z.string().optional(),
            category: zod_1.z.string().optional(),
            includeInactive: zod_1.z.coerce.boolean().optional()
        }),
        responses: {
            200: zod_1.z.array(exports.productSchema),
        },
    },
    getProductById: {
        method: "GET",
        path: "/products/:id",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        responses: {
            200: exports.productSchema,
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
    createProduct: {
        method: "POST",
        path: "/products",
        body: exports.createProductSchema,
        responses: {
            201: exports.productSchema,
        },
    },
    updateProduct: {
        method: "PUT",
        path: "/products/:id",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        body: exports.updateProductSchema,
        responses: {
            200: exports.productSchema,
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
    deleteProduct: {
        method: "DELETE",
        path: "/products/:id",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        responses: {
            200: zod_1.z.object({
                message: zod_1.z.string(),
            }),
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
});
