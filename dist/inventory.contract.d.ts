import { z } from "zod";
export declare const inventoryItemSchema: z.ZodObject<{
    productId: z.ZodString;
    tamilName: z.ZodString;
    category: z.ZodString;
    stockQuantityGrams: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    tamilName: string;
    stockQuantityGrams: number;
    productId: string;
    category: string;
}, {
    tamilName: string;
    stockQuantityGrams: number;
    productId: string;
    category: string;
}>;
export declare const updateStockSchema: z.ZodObject<{
    stockQuantityGrams: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    stockQuantityGrams: number;
}, {
    stockQuantityGrams: number;
}>;
export declare const inventoryContract: {
    getInventory: {
        method: "GET";
        path: "/inventory";
        responses: {
            200: z.ZodArray<z.ZodObject<{
                productId: z.ZodString;
                tamilName: z.ZodString;
                category: z.ZodString;
                stockQuantityGrams: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                tamilName: string;
                stockQuantityGrams: number;
                productId: string;
                category: string;
            }, {
                tamilName: string;
                stockQuantityGrams: number;
                productId: string;
                category: string;
            }>, "many">;
        };
    };
    updateStock: {
        pathParams: z.ZodObject<{
            productId: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            productId: string;
        }, {
            productId: string;
        }>;
        method: "PATCH";
        body: z.ZodObject<{
            stockQuantityGrams: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            stockQuantityGrams: number;
        }, {
            stockQuantityGrams: number;
        }>;
        path: "/inventory/:productId";
        responses: {
            200: z.ZodObject<{
                productId: z.ZodString;
                tamilName: z.ZodString;
                category: z.ZodString;
                stockQuantityGrams: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                tamilName: string;
                stockQuantityGrams: number;
                productId: string;
                category: string;
            }, {
                tamilName: string;
                stockQuantityGrams: number;
                productId: string;
                category: string;
            }>;
            404: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
};
