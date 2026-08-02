import { z } from "zod";
export declare const customerSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    email: z.ZodNullable<z.ZodString>;
    phoneNumber: z.ZodString;
    totalOrders: z.ZodNumber;
    totalSpent: z.ZodNumber;
    createdAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    email: string | null;
    name: string;
    phoneNumber: string;
    totalOrders: number;
    totalSpent: number;
    createdAt: string;
}, {
    id: string;
    email: string | null;
    name: string;
    phoneNumber: string;
    totalOrders: number;
    totalSpent: number;
    createdAt: string;
}>;
export declare const customerDetailsSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    email: z.ZodNullable<z.ZodString>;
    phoneNumber: z.ZodString;
    totalOrders: z.ZodNumber;
    totalSpent: z.ZodNumber;
    createdAt: z.ZodString;
} & {
    orders: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        totalAmount: z.ZodNumber;
        status: z.ZodString;
        createdAt: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        status: string;
        id: string;
        createdAt: string;
        totalAmount: number;
    }, {
        status: string;
        id: string;
        createdAt: string;
        totalAmount: number;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    id: string;
    email: string | null;
    name: string;
    phoneNumber: string;
    totalOrders: number;
    totalSpent: number;
    createdAt: string;
    orders: {
        status: string;
        id: string;
        createdAt: string;
        totalAmount: number;
    }[];
}, {
    id: string;
    email: string | null;
    name: string;
    phoneNumber: string;
    totalOrders: number;
    totalSpent: number;
    createdAt: string;
    orders: {
        status: string;
        id: string;
        createdAt: string;
        totalAmount: number;
    }[];
}>;
export declare const customersContract: {
    getCustomers: {
        query: z.ZodObject<{
            search: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            search?: string | undefined;
        }, {
            search?: string | undefined;
        }>;
        method: "GET";
        path: "/customers";
        responses: {
            200: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                email: z.ZodNullable<z.ZodString>;
                phoneNumber: z.ZodString;
                totalOrders: z.ZodNumber;
                totalSpent: z.ZodNumber;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                email: string | null;
                name: string;
                phoneNumber: string;
                totalOrders: number;
                totalSpent: number;
                createdAt: string;
            }, {
                id: string;
                email: string | null;
                name: string;
                phoneNumber: string;
                totalOrders: number;
                totalSpent: number;
                createdAt: string;
            }>, "many">;
        };
    };
    getCustomerById: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/customers/:id";
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                name: z.ZodString;
                phoneNumber: z.ZodString;
                email: z.ZodNullable<z.ZodString>;
                totalOrders: z.ZodNumber;
                totalSpent: z.ZodNumber;
                orders: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    totalAmount: z.ZodNumber;
                    status: z.ZodString;
                    createdAt: z.ZodString;
                }, "strip", z.ZodTypeAny, {
                    status: string;
                    id: string;
                    createdAt: string;
                    totalAmount: number;
                }, {
                    status: string;
                    id: string;
                    createdAt: string;
                    totalAmount: number;
                }>, "many">;
            }, "strip", z.ZodTypeAny, {
                id: string;
                email: string | null;
                name: string;
                phoneNumber: string;
                totalOrders: number;
                totalSpent: number;
                orders: {
                    status: string;
                    id: string;
                    createdAt: string;
                    totalAmount: number;
                }[];
            }, {
                id: string;
                email: string | null;
                name: string;
                phoneNumber: string;
                totalOrders: number;
                totalSpent: number;
                orders: {
                    status: string;
                    id: string;
                    createdAt: string;
                    totalAmount: number;
                }[];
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
