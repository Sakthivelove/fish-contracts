import { z } from "zod";
export declare const productSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodNullable<z.ZodString>;
    tamilName: z.ZodString;
    description: z.ZodNullable<z.ZodString>;
    pricePerKg: z.ZodNumber;
    imageUrl: z.ZodString;
    category: z.ZodString;
    stockQuantityGrams: z.ZodNumber;
    isActive: z.ZodBoolean;
    createdAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    description: string | null;
    name: string | null;
    createdAt: string;
    tamilName: string;
    stockQuantityGrams: number;
    pricePerKg: number;
    imageUrl: string;
    category: string;
    isActive: boolean;
}, {
    id: string;
    description: string | null;
    name: string | null;
    createdAt: string;
    tamilName: string;
    stockQuantityGrams: number;
    pricePerKg: number;
    imageUrl: string;
    category: string;
    isActive: boolean;
}>;
export declare const createProductSchema: z.ZodObject<{
    name: z.ZodNullable<z.ZodString>;
    tamilName: z.ZodString;
    description: z.ZodString;
    pricePerKg: z.ZodNumber;
    imageUrl: z.ZodString;
    category: z.ZodString;
    stockQuantityGrams: z.ZodNumber;
}, "strip", z.ZodTypeAny, {
    description: string;
    name: string | null;
    tamilName: string;
    stockQuantityGrams: number;
    pricePerKg: number;
    imageUrl: string;
    category: string;
}, {
    description: string;
    name: string | null;
    tamilName: string;
    stockQuantityGrams: number;
    pricePerKg: number;
    imageUrl: string;
    category: string;
}>;
export declare const updateProductSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    tamilName: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    pricePerKg: z.ZodOptional<z.ZodNumber>;
    imageUrl: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodString>;
    stockQuantityGrams: z.ZodOptional<z.ZodNumber>;
} & {
    isActive: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    description?: string | undefined;
    name?: string | null | undefined;
    tamilName?: string | undefined;
    stockQuantityGrams?: number | undefined;
    pricePerKg?: number | undefined;
    imageUrl?: string | undefined;
    category?: string | undefined;
    isActive?: boolean | undefined;
}, {
    description?: string | undefined;
    name?: string | null | undefined;
    tamilName?: string | undefined;
    stockQuantityGrams?: number | undefined;
    pricePerKg?: number | undefined;
    imageUrl?: string | undefined;
    category?: string | undefined;
    isActive?: boolean | undefined;
}>;
export declare const productsContract: {
    getProducts: {
        query: z.ZodObject<{
            search: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
            includeInactive: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            search?: string | undefined;
            category?: string | undefined;
            includeInactive?: boolean | undefined;
        }, {
            search?: string | undefined;
            category?: string | undefined;
            includeInactive?: boolean | undefined;
        }>;
        method: "GET";
        path: "/products";
        responses: {
            200: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                tamilName: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                pricePerKg: z.ZodNumber;
                imageUrl: z.ZodString;
                category: z.ZodString;
                stockQuantityGrams: z.ZodNumber;
                isActive: z.ZodBoolean;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
            }, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
            }>, "many">;
        };
    };
    getProductById: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/products/:id";
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                tamilName: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                pricePerKg: z.ZodNumber;
                imageUrl: z.ZodString;
                category: z.ZodString;
                stockQuantityGrams: z.ZodNumber;
                isActive: z.ZodBoolean;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
            }, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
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
    createProduct: {
        method: "POST";
        body: z.ZodObject<{
            name: z.ZodNullable<z.ZodString>;
            tamilName: z.ZodString;
            description: z.ZodString;
            pricePerKg: z.ZodNumber;
            imageUrl: z.ZodString;
            category: z.ZodString;
            stockQuantityGrams: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            description: string;
            name: string | null;
            tamilName: string;
            stockQuantityGrams: number;
            pricePerKg: number;
            imageUrl: string;
            category: string;
        }, {
            description: string;
            name: string | null;
            tamilName: string;
            stockQuantityGrams: number;
            pricePerKg: number;
            imageUrl: string;
            category: string;
        }>;
        path: "/products";
        responses: {
            201: z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                tamilName: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                pricePerKg: z.ZodNumber;
                imageUrl: z.ZodString;
                category: z.ZodString;
                stockQuantityGrams: z.ZodNumber;
                isActive: z.ZodBoolean;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
            }, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
            }>;
        };
    };
    updateProduct: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PUT";
        body: z.ZodObject<{
            name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            tamilName: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            pricePerKg: z.ZodOptional<z.ZodNumber>;
            imageUrl: z.ZodOptional<z.ZodString>;
            category: z.ZodOptional<z.ZodString>;
            stockQuantityGrams: z.ZodOptional<z.ZodNumber>;
        } & {
            isActive: z.ZodOptional<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            description?: string | undefined;
            name?: string | null | undefined;
            tamilName?: string | undefined;
            stockQuantityGrams?: number | undefined;
            pricePerKg?: number | undefined;
            imageUrl?: string | undefined;
            category?: string | undefined;
            isActive?: boolean | undefined;
        }, {
            description?: string | undefined;
            name?: string | null | undefined;
            tamilName?: string | undefined;
            stockQuantityGrams?: number | undefined;
            pricePerKg?: number | undefined;
            imageUrl?: string | undefined;
            category?: string | undefined;
            isActive?: boolean | undefined;
        }>;
        path: "/products/:id";
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                name: z.ZodNullable<z.ZodString>;
                tamilName: z.ZodString;
                description: z.ZodNullable<z.ZodString>;
                pricePerKg: z.ZodNumber;
                imageUrl: z.ZodString;
                category: z.ZodString;
                stockQuantityGrams: z.ZodNumber;
                isActive: z.ZodBoolean;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
            }, {
                id: string;
                description: string | null;
                name: string | null;
                createdAt: string;
                tamilName: string;
                stockQuantityGrams: number;
                pricePerKg: number;
                imageUrl: string;
                category: string;
                isActive: boolean;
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
    deleteProduct: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "DELETE";
        path: "/products/:id";
        responses: {
            200: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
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
