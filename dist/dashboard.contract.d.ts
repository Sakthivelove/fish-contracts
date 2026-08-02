import { z } from "zod";
export declare const dashboardContract: {
    getStats: {
        method: "GET";
        path: "/dashboard/stats";
        responses: {
            200: z.ZodObject<{
                totalProducts: z.ZodNumber;
                totalOrders: z.ZodNumber;
                pendingOrders: z.ZodNumber;
                deliveredOrders: z.ZodNumber;
                totalRevenue: z.ZodNumber;
                recentOrders: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    customerName: z.ZodString;
                    totalAmount: z.ZodNumber;
                    status: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    status: string;
                    id: string;
                    totalAmount: number;
                    customerName: string;
                }, {
                    status: string;
                    id: string;
                    totalAmount: number;
                    customerName: string;
                }>, "many">;
                lowStockProducts: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    tamilName: z.ZodString;
                    stockQuantityGrams: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }, {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }>, "many">;
                todayOrders: z.ZodNumber;
                todayRevenue: z.ZodNumber;
                monthlyOrders: z.ZodNumber;
                monthlyRevenue: z.ZodNumber;
                topSellingProducts: z.ZodArray<z.ZodObject<{
                    productId: z.ZodString;
                    tamilName: z.ZodString;
                    totalSoldGrams: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }, {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                totalOrders: number;
                totalProducts: number;
                pendingOrders: number;
                deliveredOrders: number;
                totalRevenue: number;
                recentOrders: {
                    status: string;
                    id: string;
                    totalAmount: number;
                    customerName: string;
                }[];
                lowStockProducts: {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }[];
                todayOrders: number;
                todayRevenue: number;
                monthlyOrders: number;
                monthlyRevenue: number;
                topSellingProducts: {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }[];
            }, {
                totalOrders: number;
                totalProducts: number;
                pendingOrders: number;
                deliveredOrders: number;
                totalRevenue: number;
                recentOrders: {
                    status: string;
                    id: string;
                    totalAmount: number;
                    customerName: string;
                }[];
                lowStockProducts: {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }[];
                todayOrders: number;
                todayRevenue: number;
                monthlyOrders: number;
                monthlyRevenue: number;
                topSellingProducts: {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }[];
            }>;
        };
    };
};
