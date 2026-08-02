"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportsContract = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.reportsContract = c.router({
    getSummary: {
        method: "GET",
        path: "/reports/summary",
        responses: {
            200: zod_1.z.object({
                totalRevenue: zod_1.z.number(),
                totalOrders: zod_1.z.number(),
                topProducts: zod_1.z.array(zod_1.z.object({
                    productId: zod_1.z.string(),
                    tamilName: zod_1.z.string(),
                    quantitySoldGrams: zod_1.z.number(),
                })),
                statusCounts: zod_1.z.array(zod_1.z.object({
                    status: zod_1.z.string(),
                    count: zod_1.z.number(),
                })),
            }),
        },
    },
});
