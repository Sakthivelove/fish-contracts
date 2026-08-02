import { z } from "zod";
export declare const reportsContract: {
    getSummary: {
        method: "GET";
        path: "/reports/summary";
        responses: {
            200: z.ZodObject<{
                totalRevenue: z.ZodNumber;
                totalOrders: z.ZodNumber;
                topProducts: z.ZodArray<z.ZodObject<{
                    productId: z.ZodString;
                    tamilName: z.ZodString;
                    quantitySoldGrams: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }, {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }>, "many">;
                statusCounts: z.ZodArray<z.ZodObject<{
                    status: z.ZodString;
                    count: z.ZodNumber;
                }, "strip", z.ZodTypeAny, {
                    status: string;
                    count: number;
                }, {
                    status: string;
                    count: number;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                totalOrders: number;
                totalRevenue: number;
                topProducts: {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }[];
                statusCounts: {
                    status: string;
                    count: number;
                }[];
            }, {
                totalOrders: number;
                totalRevenue: number;
                topProducts: {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }[];
                statusCounts: {
                    status: string;
                    count: number;
                }[];
            }>;
        };
    };
};
