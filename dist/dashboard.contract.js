"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardContract = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.dashboardContract = c.router({
    getStats: {
        method: "GET",
        path: "/dashboard/stats",
        responses: {
            200: zod_1.z.object({
                totalProducts: zod_1.z.number(),
                totalOrders: zod_1.z.number(),
                pendingOrders: zod_1.z.number(),
                deliveredOrders: zod_1.z.number(),
                totalRevenue: zod_1.z.number(),
                recentOrders: zod_1.z.array(zod_1.z.object({
                    id: zod_1.z.string(),
                    customerName: zod_1.z.string(),
                    totalAmount: zod_1.z.number(),
                    status: zod_1.z.string(),
                })),
                lowStockProducts: zod_1.z.array(zod_1.z.object({
                    id: zod_1.z.string(),
                    tamilName: zod_1.z.string(),
                    stockQuantityGrams: zod_1.z.number(),
                })),
                todayOrders: zod_1.z.number(),
                todayRevenue: zod_1.z.number(),
                monthlyOrders: zod_1.z.number(),
                monthlyRevenue: zod_1.z.number(),
                topSellingProducts: zod_1.z.array(zod_1.z.object({
                    productId: zod_1.z.string(),
                    tamilName: zod_1.z.string(),
                    totalSoldGrams: zod_1.z.number(),
                })),
            }),
        },
    },
});
