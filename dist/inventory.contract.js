"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inventoryContract = exports.updateStockSchema = exports.inventoryItemSchema = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.inventoryItemSchema = zod_1.z.object({
    productId: zod_1.z.string(),
    tamilName: zod_1.z.string(),
    category: zod_1.z.string(),
    stockQuantityGrams: zod_1.z.number(),
});
exports.updateStockSchema = zod_1.z.object({
    stockQuantityGrams: zod_1.z.number().min(0),
});
exports.inventoryContract = c.router({
    getInventory: {
        method: "GET",
        path: "/inventory",
        responses: {
            200: zod_1.z.array(exports.inventoryItemSchema),
        },
    },
    updateStock: {
        method: "PATCH",
        path: "/inventory/:productId",
        pathParams: zod_1.z.object({
            productId: zod_1.z.string(),
        }),
        body: exports.updateStockSchema,
        responses: {
            200: exports.inventoryItemSchema,
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
});
