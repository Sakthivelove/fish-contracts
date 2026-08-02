export declare const contract: {
    uploadImage: {
        method: "POST";
        contentType: "multipart/form-data";
        body: import("zod").ZodAny;
        path: "/upload";
        responses: {
            200: import("zod").ZodObject<{
                imageUrl: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                imageUrl: string;
            }, {
                imageUrl: string;
            }>;
            400: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            500: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getSummary: {
        method: "GET";
        path: "/reports/summary";
        responses: {
            200: import("zod").ZodObject<{
                totalRevenue: import("zod").ZodNumber;
                totalOrders: import("zod").ZodNumber;
                topProducts: import("zod").ZodArray<import("zod").ZodObject<{
                    productId: import("zod").ZodString;
                    tamilName: import("zod").ZodString;
                    quantitySoldGrams: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }, {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }>, "many">;
                statusCounts: import("zod").ZodArray<import("zod").ZodObject<{
                    status: import("zod").ZodString;
                    count: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    status: string;
                    count: number;
                }, {
                    status: string;
                    count: number;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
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
    getCustomers: {
        query: import("zod").ZodObject<{
            search: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            search?: string | undefined;
        }, {
            search?: string | undefined;
        }>;
        method: "GET";
        path: "/customers";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodString;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                phoneNumber: import("zod").ZodString;
                totalOrders: import("zod").ZodNumber;
                totalSpent: import("zod").ZodNumber;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/customers/:id";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodString;
                phoneNumber: import("zod").ZodString;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                totalOrders: import("zod").ZodNumber;
                totalSpent: import("zod").ZodNumber;
                orders: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    totalAmount: import("zod").ZodNumber;
                    status: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                }, "strip", import("zod").ZodTypeAny, {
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
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getInventory: {
        method: "GET";
        path: "/inventory";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                productId: import("zod").ZodString;
                tamilName: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            productId: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            productId: string;
        }, {
            productId: string;
        }>;
        method: "PATCH";
        body: import("zod").ZodObject<{
            stockQuantityGrams: import("zod").ZodNumber;
        }, "strip", import("zod").ZodTypeAny, {
            stockQuantityGrams: number;
        }, {
            stockQuantityGrams: number;
        }>;
        path: "/inventory/:productId";
        responses: {
            200: import("zod").ZodObject<{
                productId: import("zod").ZodString;
                tamilName: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getStats: {
        method: "GET";
        path: "/dashboard/stats";
        responses: {
            200: import("zod").ZodObject<{
                totalProducts: import("zod").ZodNumber;
                totalOrders: import("zod").ZodNumber;
                pendingOrders: import("zod").ZodNumber;
                deliveredOrders: import("zod").ZodNumber;
                totalRevenue: import("zod").ZodNumber;
                recentOrders: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    customerName: import("zod").ZodString;
                    totalAmount: import("zod").ZodNumber;
                    status: import("zod").ZodString;
                }, "strip", import("zod").ZodTypeAny, {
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
                lowStockProducts: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    tamilName: import("zod").ZodString;
                    stockQuantityGrams: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }, {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }>, "many">;
                todayOrders: import("zod").ZodNumber;
                todayRevenue: import("zod").ZodNumber;
                monthlyOrders: import("zod").ZodNumber;
                monthlyRevenue: import("zod").ZodNumber;
                topSellingProducts: import("zod").ZodArray<import("zod").ZodObject<{
                    productId: import("zod").ZodString;
                    tamilName: import("zod").ZodString;
                    totalSoldGrams: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }, {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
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
    getOrders: {
        query: import("zod").ZodObject<{
            search: import("zod").ZodOptional<import("zod").ZodString>;
            status: import("zod").ZodOptional<import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>>;
        }, "strip", import("zod").ZodTypeAny, {
            status?: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED" | undefined;
            search?: string | undefined;
        }, {
            status?: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED" | undefined;
            search?: string | undefined;
        }>;
        method: "GET";
        path: "/orders";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }>, "many">;
        };
    };
    getOrderById: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/orders/:id";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            } & {
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    quantityGrams: import("zod").ZodNumber;
                    subtotal: import("zod").ZodNumber;
                    cuttingOption: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    product: import("zod").ZodObject<{
                        id: import("zod").ZodString;
                        name: import("zod").ZodString;
                        tamilName: import("zod").ZodString;
                    }, "strip", import("zod").ZodTypeAny, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }>;
                }, "strip", import("zod").ZodTypeAny, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    createOrder: {
        method: "POST";
        body: import("zod").ZodObject<{
            customer: import("zod").ZodObject<{
                name: import("zod").ZodString;
                phoneNumber: import("zod").ZodString;
                email: import("zod").ZodUnion<[import("zod").ZodOptional<import("zod").ZodString>, import("zod").ZodLiteral<"">]>;
            }, "strip", import("zod").ZodTypeAny, {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            }, {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            }>;
            deliveryAddress: import("zod").ZodString;
            pincode: import("zod").ZodString;
            paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
            items: import("zod").ZodArray<import("zod").ZodObject<{
                productId: import("zod").ZodString;
                quantityGrams: import("zod").ZodNumber;
                cuttingOption: import("zod").ZodOptional<import("zod").ZodString>;
            }, "strip", import("zod").ZodTypeAny, {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }, {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }>, "many">;
            transactionId: import("zod").ZodNullable<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            paymentMethod: "COD" | "UPI";
            transactionId: string | null;
            deliveryAddress: string;
            pincode: string;
            items: {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }[];
            customer: {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            };
        }, {
            paymentMethod: "COD" | "UPI";
            transactionId: string | null;
            deliveryAddress: string;
            pincode: string;
            items: {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }[];
            customer: {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            };
        }>;
        path: "/orders";
        responses: {
            201: import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            } & {
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    quantityGrams: import("zod").ZodNumber;
                    subtotal: import("zod").ZodNumber;
                    cuttingOption: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    product: import("zod").ZodObject<{
                        id: import("zod").ZodString;
                        name: import("zod").ZodString;
                        tamilName: import("zod").ZodString;
                    }, "strip", import("zod").ZodTypeAny, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }>;
                }, "strip", import("zod").ZodTypeAny, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }>;
            400: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    updateOrderStatus: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PATCH";
        body: import("zod").ZodObject<{
            status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
        }, "strip", import("zod").ZodTypeAny, {
            status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
        }, {
            status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
        }>;
        path: "/orders/:id/status";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getOrdersByPhone: {
        pathParams: import("zod").ZodObject<{
            phone: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            phone: string;
        }, {
            phone: string;
        }>;
        method: "GET";
        path: "/orders/customer/:phone";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }>, "many">;
        };
    };
    cancelOrder: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PATCH";
        body: import("zod").ZodObject<{
            cancelledBy: import("zod").ZodEnum<["CUSTOMER", "ADMIN"]>;
            reason: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            cancelledBy: "ADMIN" | "CUSTOMER";
            reason?: string | undefined;
        }, {
            cancelledBy: "ADMIN" | "CUSTOMER";
            reason?: string | undefined;
        }>;
        path: "/orders/:id/cancel";
        responses: {
            200: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            400: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getProducts: {
        query: import("zod").ZodObject<{
            search: import("zod").ZodOptional<import("zod").ZodString>;
            category: import("zod").ZodOptional<import("zod").ZodString>;
            includeInactive: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, "strip", import("zod").ZodTypeAny, {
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
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/products/:id";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    createProduct: {
        method: "POST";
        body: import("zod").ZodObject<{
            name: import("zod").ZodNullable<import("zod").ZodString>;
            tamilName: import("zod").ZodString;
            description: import("zod").ZodString;
            pricePerKg: import("zod").ZodNumber;
            imageUrl: import("zod").ZodString;
            category: import("zod").ZodString;
            stockQuantityGrams: import("zod").ZodNumber;
        }, "strip", import("zod").ZodTypeAny, {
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
            201: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PUT";
        body: import("zod").ZodObject<{
            name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            tamilName: import("zod").ZodOptional<import("zod").ZodString>;
            description: import("zod").ZodOptional<import("zod").ZodString>;
            pricePerKg: import("zod").ZodOptional<import("zod").ZodNumber>;
            imageUrl: import("zod").ZodOptional<import("zod").ZodString>;
            category: import("zod").ZodOptional<import("zod").ZodString>;
            stockQuantityGrams: import("zod").ZodOptional<import("zod").ZodNumber>;
        } & {
            isActive: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, "strip", import("zod").ZodTypeAny, {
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
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    deleteProduct: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "DELETE";
        path: "/products/:id";
        responses: {
            200: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    login: {
        method: "POST";
        body: import("zod").ZodObject<{
            username: import("zod").ZodString;
            password: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            username: string;
            password: string;
        }, {
            username: string;
            password: string;
        }>;
        path: "/auth/login";
        responses: {
            200: import("zod").ZodObject<{
                token: import("zod").ZodString;
                admin: import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    username: import("zod").ZodString;
                    email: import("zod").ZodString;
                    role: import("zod").ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
                }, "strip", import("zod").ZodTypeAny, {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                }, {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                }>;
            }, "strip", import("zod").ZodTypeAny, {
                token: string;
                admin: {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                };
            }, {
                token: string;
                admin: {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                };
            }>;
            401: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    me: {
        method: "GET";
        path: "/auth/me";
        headers: import("zod").ZodObject<{
            authorization: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            authorization: string;
        }, {
            authorization: string;
        }>;
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                username: import("zod").ZodString;
                email: import("zod").ZodString;
                role: import("zod").ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
            }, "strip", import("zod").ZodTypeAny, {
                username: string;
                id: string;
                email: string;
                role: "SUPER_ADMIN" | "ADMIN";
            }, {
                username: string;
                id: string;
                email: string;
                role: "SUPER_ADMIN" | "ADMIN";
            }>;
            401: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
};
export declare const expressRouterContract: {
    getSummary: {
        method: "GET";
        path: "/reports/summary";
        responses: {
            200: import("zod").ZodObject<{
                totalRevenue: import("zod").ZodNumber;
                totalOrders: import("zod").ZodNumber;
                topProducts: import("zod").ZodArray<import("zod").ZodObject<{
                    productId: import("zod").ZodString;
                    tamilName: import("zod").ZodString;
                    quantitySoldGrams: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }, {
                    tamilName: string;
                    productId: string;
                    quantitySoldGrams: number;
                }>, "many">;
                statusCounts: import("zod").ZodArray<import("zod").ZodObject<{
                    status: import("zod").ZodString;
                    count: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    status: string;
                    count: number;
                }, {
                    status: string;
                    count: number;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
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
    getCustomers: {
        query: import("zod").ZodObject<{
            search: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            search?: string | undefined;
        }, {
            search?: string | undefined;
        }>;
        method: "GET";
        path: "/customers";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodString;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                phoneNumber: import("zod").ZodString;
                totalOrders: import("zod").ZodNumber;
                totalSpent: import("zod").ZodNumber;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/customers/:id";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodString;
                phoneNumber: import("zod").ZodString;
                email: import("zod").ZodNullable<import("zod").ZodString>;
                totalOrders: import("zod").ZodNumber;
                totalSpent: import("zod").ZodNumber;
                orders: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    totalAmount: import("zod").ZodNumber;
                    status: import("zod").ZodString;
                    createdAt: import("zod").ZodString;
                }, "strip", import("zod").ZodTypeAny, {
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
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getInventory: {
        method: "GET";
        path: "/inventory";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                productId: import("zod").ZodString;
                tamilName: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            productId: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            productId: string;
        }, {
            productId: string;
        }>;
        method: "PATCH";
        body: import("zod").ZodObject<{
            stockQuantityGrams: import("zod").ZodNumber;
        }, "strip", import("zod").ZodTypeAny, {
            stockQuantityGrams: number;
        }, {
            stockQuantityGrams: number;
        }>;
        path: "/inventory/:productId";
        responses: {
            200: import("zod").ZodObject<{
                productId: import("zod").ZodString;
                tamilName: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getStats: {
        method: "GET";
        path: "/dashboard/stats";
        responses: {
            200: import("zod").ZodObject<{
                totalProducts: import("zod").ZodNumber;
                totalOrders: import("zod").ZodNumber;
                pendingOrders: import("zod").ZodNumber;
                deliveredOrders: import("zod").ZodNumber;
                totalRevenue: import("zod").ZodNumber;
                recentOrders: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    customerName: import("zod").ZodString;
                    totalAmount: import("zod").ZodNumber;
                    status: import("zod").ZodString;
                }, "strip", import("zod").ZodTypeAny, {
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
                lowStockProducts: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    tamilName: import("zod").ZodString;
                    stockQuantityGrams: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }, {
                    id: string;
                    tamilName: string;
                    stockQuantityGrams: number;
                }>, "many">;
                todayOrders: import("zod").ZodNumber;
                todayRevenue: import("zod").ZodNumber;
                monthlyOrders: import("zod").ZodNumber;
                monthlyRevenue: import("zod").ZodNumber;
                topSellingProducts: import("zod").ZodArray<import("zod").ZodObject<{
                    productId: import("zod").ZodString;
                    tamilName: import("zod").ZodString;
                    totalSoldGrams: import("zod").ZodNumber;
                }, "strip", import("zod").ZodTypeAny, {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }, {
                    tamilName: string;
                    productId: string;
                    totalSoldGrams: number;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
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
    getOrders: {
        query: import("zod").ZodObject<{
            search: import("zod").ZodOptional<import("zod").ZodString>;
            status: import("zod").ZodOptional<import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>>;
        }, "strip", import("zod").ZodTypeAny, {
            status?: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED" | undefined;
            search?: string | undefined;
        }, {
            status?: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED" | undefined;
            search?: string | undefined;
        }>;
        method: "GET";
        path: "/orders";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }>, "many">;
        };
    };
    getOrderById: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/orders/:id";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            } & {
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    quantityGrams: import("zod").ZodNumber;
                    subtotal: import("zod").ZodNumber;
                    cuttingOption: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    product: import("zod").ZodObject<{
                        id: import("zod").ZodString;
                        name: import("zod").ZodString;
                        tamilName: import("zod").ZodString;
                    }, "strip", import("zod").ZodTypeAny, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }>;
                }, "strip", import("zod").ZodTypeAny, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    createOrder: {
        method: "POST";
        body: import("zod").ZodObject<{
            customer: import("zod").ZodObject<{
                name: import("zod").ZodString;
                phoneNumber: import("zod").ZodString;
                email: import("zod").ZodUnion<[import("zod").ZodOptional<import("zod").ZodString>, import("zod").ZodLiteral<"">]>;
            }, "strip", import("zod").ZodTypeAny, {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            }, {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            }>;
            deliveryAddress: import("zod").ZodString;
            pincode: import("zod").ZodString;
            paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
            items: import("zod").ZodArray<import("zod").ZodObject<{
                productId: import("zod").ZodString;
                quantityGrams: import("zod").ZodNumber;
                cuttingOption: import("zod").ZodOptional<import("zod").ZodString>;
            }, "strip", import("zod").ZodTypeAny, {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }, {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }>, "many">;
            transactionId: import("zod").ZodNullable<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            paymentMethod: "COD" | "UPI";
            transactionId: string | null;
            deliveryAddress: string;
            pincode: string;
            items: {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }[];
            customer: {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            };
        }, {
            paymentMethod: "COD" | "UPI";
            transactionId: string | null;
            deliveryAddress: string;
            pincode: string;
            items: {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }[];
            customer: {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            };
        }>;
        path: "/orders";
        responses: {
            201: import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            } & {
                items: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodNumber;
                    quantityGrams: import("zod").ZodNumber;
                    subtotal: import("zod").ZodNumber;
                    cuttingOption: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
                    product: import("zod").ZodObject<{
                        id: import("zod").ZodString;
                        name: import("zod").ZodString;
                        tamilName: import("zod").ZodString;
                    }, "strip", import("zod").ZodTypeAny, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }>;
                }, "strip", import("zod").ZodTypeAny, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }, {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }>, "many">;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
                items: {
                    id: number;
                    quantityGrams: number;
                    subtotal: number;
                    product: {
                        id: string;
                        name: string;
                        tamilName: string;
                    };
                    cuttingOption?: string | null | undefined;
                }[];
            }>;
            400: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    updateOrderStatus: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PATCH";
        body: import("zod").ZodObject<{
            status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
        }, "strip", import("zod").ZodTypeAny, {
            status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
        }, {
            status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
        }>;
        path: "/orders/:id/status";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getOrdersByPhone: {
        pathParams: import("zod").ZodObject<{
            phone: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            phone: string;
        }, {
            phone: string;
        }>;
        method: "GET";
        path: "/orders/customer/:phone";
        responses: {
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                customerName: import("zod").ZodString;
                phone: import("zod").ZodString;
                totalAmount: import("zod").ZodNumber;
                status: import("zod").ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: import("zod").ZodEnum<["COD", "UPI"]>;
                paymentStatus: import("zod").ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: import("zod").ZodNullable<import("zod").ZodString>;
                deliveryAddress: import("zod").ZodString;
                pincode: import("zod").ZodString;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }, {
                status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
                id: string;
                createdAt: string;
                totalAmount: number;
                customerName: string;
                phone: string;
                paymentMethod: "COD" | "UPI";
                paymentStatus: "PENDING" | "PAID" | "FAILED";
                transactionId: string | null;
                deliveryAddress: string;
                pincode: string;
            }>, "many">;
        };
    };
    cancelOrder: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PATCH";
        body: import("zod").ZodObject<{
            cancelledBy: import("zod").ZodEnum<["CUSTOMER", "ADMIN"]>;
            reason: import("zod").ZodOptional<import("zod").ZodString>;
        }, "strip", import("zod").ZodTypeAny, {
            cancelledBy: "ADMIN" | "CUSTOMER";
            reason?: string | undefined;
        }, {
            cancelledBy: "ADMIN" | "CUSTOMER";
            reason?: string | undefined;
        }>;
        path: "/orders/:id/cancel";
        responses: {
            200: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            400: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getProducts: {
        query: import("zod").ZodObject<{
            search: import("zod").ZodOptional<import("zod").ZodString>;
            category: import("zod").ZodOptional<import("zod").ZodString>;
            includeInactive: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, "strip", import("zod").ZodTypeAny, {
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
            200: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/products/:id";
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    createProduct: {
        method: "POST";
        body: import("zod").ZodObject<{
            name: import("zod").ZodNullable<import("zod").ZodString>;
            tamilName: import("zod").ZodString;
            description: import("zod").ZodString;
            pricePerKg: import("zod").ZodNumber;
            imageUrl: import("zod").ZodString;
            category: import("zod").ZodString;
            stockQuantityGrams: import("zod").ZodNumber;
        }, "strip", import("zod").ZodTypeAny, {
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
            201: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PUT";
        body: import("zod").ZodObject<{
            name: import("zod").ZodOptional<import("zod").ZodNullable<import("zod").ZodString>>;
            tamilName: import("zod").ZodOptional<import("zod").ZodString>;
            description: import("zod").ZodOptional<import("zod").ZodString>;
            pricePerKg: import("zod").ZodOptional<import("zod").ZodNumber>;
            imageUrl: import("zod").ZodOptional<import("zod").ZodString>;
            category: import("zod").ZodOptional<import("zod").ZodString>;
            stockQuantityGrams: import("zod").ZodOptional<import("zod").ZodNumber>;
        } & {
            isActive: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, "strip", import("zod").ZodTypeAny, {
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
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                name: import("zod").ZodNullable<import("zod").ZodString>;
                tamilName: import("zod").ZodString;
                description: import("zod").ZodNullable<import("zod").ZodString>;
                pricePerKg: import("zod").ZodNumber;
                imageUrl: import("zod").ZodString;
                category: import("zod").ZodString;
                stockQuantityGrams: import("zod").ZodNumber;
                isActive: import("zod").ZodBoolean;
                createdAt: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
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
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    deleteProduct: {
        pathParams: import("zod").ZodObject<{
            id: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "DELETE";
        path: "/products/:id";
        responses: {
            200: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            404: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    login: {
        method: "POST";
        body: import("zod").ZodObject<{
            username: import("zod").ZodString;
            password: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            username: string;
            password: string;
        }, {
            username: string;
            password: string;
        }>;
        path: "/auth/login";
        responses: {
            200: import("zod").ZodObject<{
                token: import("zod").ZodString;
                admin: import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    username: import("zod").ZodString;
                    email: import("zod").ZodString;
                    role: import("zod").ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
                }, "strip", import("zod").ZodTypeAny, {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                }, {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                }>;
            }, "strip", import("zod").ZodTypeAny, {
                token: string;
                admin: {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                };
            }, {
                token: string;
                admin: {
                    username: string;
                    id: string;
                    email: string;
                    role: "SUPER_ADMIN" | "ADMIN";
                };
            }>;
            401: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    me: {
        method: "GET";
        path: "/auth/me";
        headers: import("zod").ZodObject<{
            authorization: import("zod").ZodString;
        }, "strip", import("zod").ZodTypeAny, {
            authorization: string;
        }, {
            authorization: string;
        }>;
        responses: {
            200: import("zod").ZodObject<{
                id: import("zod").ZodString;
                username: import("zod").ZodString;
                email: import("zod").ZodString;
                role: import("zod").ZodEnum<["SUPER_ADMIN", "ADMIN"]>;
            }, "strip", import("zod").ZodTypeAny, {
                username: string;
                id: string;
                email: string;
                role: "SUPER_ADMIN" | "ADMIN";
            }, {
                username: string;
                id: string;
                email: string;
                role: "SUPER_ADMIN" | "ADMIN";
            }>;
            401: import("zod").ZodObject<{
                message: import("zod").ZodString;
            }, "strip", import("zod").ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
};
export * from "./auth.contract";
export * from "./products.contract";
export * from "./orders.contract";
export * from "./dashboard.contract";
export * from "./inventory.contract";
export * from "./customers.contract";
export * from "./reports.contract";
export * from "./upload.contract";
