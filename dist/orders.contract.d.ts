import { z } from "zod";
export declare const orderStatusSchema: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
export declare const paymentStatusSchema: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
export declare const paymentMethodSchema: z.ZodEnum<["COD", "UPI"]>;
export declare const orderItemSchema: z.ZodObject<{
    id: z.ZodNumber;
    quantityGrams: z.ZodNumber;
    subtotal: z.ZodNumber;
    cuttingOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    product: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        tamilName: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        tamilName: string;
    }, {
        id: string;
        name: string;
        tamilName: string;
    }>;
}, "strip", z.ZodTypeAny, {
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
}>;
export declare const orderSchema: z.ZodObject<{
    id: z.ZodString;
    customerName: z.ZodString;
    phone: z.ZodString;
    totalAmount: z.ZodNumber;
    status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
    paymentMethod: z.ZodEnum<["COD", "UPI"]>;
    paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
    transactionId: z.ZodNullable<z.ZodString>;
    deliveryAddress: z.ZodString;
    pincode: z.ZodString;
    createdAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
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
export declare const singleOrderSchema: z.ZodObject<{
    id: z.ZodString;
    customerName: z.ZodString;
    phone: z.ZodString;
    totalAmount: z.ZodNumber;
    status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
    paymentMethod: z.ZodEnum<["COD", "UPI"]>;
    paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
    transactionId: z.ZodNullable<z.ZodString>;
    deliveryAddress: z.ZodString;
    pincode: z.ZodString;
    createdAt: z.ZodString;
} & {
    items: z.ZodArray<z.ZodObject<{
        id: z.ZodNumber;
        quantityGrams: z.ZodNumber;
        subtotal: z.ZodNumber;
        cuttingOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        product: z.ZodObject<{
            id: z.ZodString;
            name: z.ZodString;
            tamilName: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
            name: string;
            tamilName: string;
        }, {
            id: string;
            name: string;
            tamilName: string;
        }>;
    }, "strip", z.ZodTypeAny, {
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
}, "strip", z.ZodTypeAny, {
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
export declare const updateOrderStatusSchema: z.ZodObject<{
    status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
}, "strip", z.ZodTypeAny, {
    status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
}, {
    status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
}>;
export declare const CreateOrderItemSchema: z.ZodObject<{
    productId: z.ZodString;
    quantityGrams: z.ZodNumber;
    cuttingOption: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    productId: string;
    quantityGrams: number;
    cuttingOption?: string | undefined;
}, {
    productId: string;
    quantityGrams: number;
    cuttingOption?: string | undefined;
}>;
export declare const CreateOrderInputSchema: z.ZodObject<{
    customer: z.ZodObject<{
        name: z.ZodString;
        phoneNumber: z.ZodString;
        email: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        phoneNumber: string;
        email?: string | undefined;
    }, {
        name: string;
        phoneNumber: string;
        email?: string | undefined;
    }>;
    deliveryAddress: z.ZodString;
    pincode: z.ZodString;
    paymentMethod: z.ZodEnum<["COD", "UPI"]>;
    items: z.ZodArray<z.ZodObject<{
        productId: z.ZodString;
        quantityGrams: z.ZodNumber;
        cuttingOption: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        productId: string;
        quantityGrams: number;
        cuttingOption?: string | undefined;
    }, {
        productId: string;
        quantityGrams: number;
        cuttingOption?: string | undefined;
    }>, "many">;
    transactionId: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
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
export declare const CancelOrderSchema: z.ZodObject<{
    cancelledBy: z.ZodEnum<["CUSTOMER", "ADMIN"]>;
    reason: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    cancelledBy: "ADMIN" | "CUSTOMER";
    reason?: string | undefined;
}, {
    cancelledBy: "ADMIN" | "CUSTOMER";
    reason?: string | undefined;
}>;
export declare const ordersContract: {
    getOrders: {
        query: z.ZodObject<{
            search: z.ZodOptional<z.ZodString>;
            status: z.ZodOptional<z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>>;
        }, "strip", z.ZodTypeAny, {
            status?: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED" | undefined;
            search?: string | undefined;
        }, {
            status?: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED" | undefined;
            search?: string | undefined;
        }>;
        method: "GET";
        path: "/orders";
        responses: {
            200: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                customerName: z.ZodString;
                phone: z.ZodString;
                totalAmount: z.ZodNumber;
                status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: z.ZodEnum<["COD", "UPI"]>;
                paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: z.ZodNullable<z.ZodString>;
                deliveryAddress: z.ZodString;
                pincode: z.ZodString;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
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
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "GET";
        path: "/orders/:id";
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                customerName: z.ZodString;
                phone: z.ZodString;
                totalAmount: z.ZodNumber;
                status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: z.ZodEnum<["COD", "UPI"]>;
                paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: z.ZodNullable<z.ZodString>;
                deliveryAddress: z.ZodString;
                pincode: z.ZodString;
                createdAt: z.ZodString;
            } & {
                items: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    quantityGrams: z.ZodNumber;
                    subtotal: z.ZodNumber;
                    cuttingOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    product: z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        tamilName: z.ZodString;
                    }, "strip", z.ZodTypeAny, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }>;
                }, "strip", z.ZodTypeAny, {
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
            }, "strip", z.ZodTypeAny, {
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
            404: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    createOrder: {
        method: "POST";
        body: z.ZodObject<{
            customer: z.ZodObject<{
                name: z.ZodString;
                phoneNumber: z.ZodString;
                email: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
            }, "strip", z.ZodTypeAny, {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            }, {
                name: string;
                phoneNumber: string;
                email?: string | undefined;
            }>;
            deliveryAddress: z.ZodString;
            pincode: z.ZodString;
            paymentMethod: z.ZodEnum<["COD", "UPI"]>;
            items: z.ZodArray<z.ZodObject<{
                productId: z.ZodString;
                quantityGrams: z.ZodNumber;
                cuttingOption: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }, {
                productId: string;
                quantityGrams: number;
                cuttingOption?: string | undefined;
            }>, "many">;
            transactionId: z.ZodNullable<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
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
            201: z.ZodObject<{
                id: z.ZodString;
                customerName: z.ZodString;
                phone: z.ZodString;
                totalAmount: z.ZodNumber;
                status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: z.ZodEnum<["COD", "UPI"]>;
                paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: z.ZodNullable<z.ZodString>;
                deliveryAddress: z.ZodString;
                pincode: z.ZodString;
                createdAt: z.ZodString;
            } & {
                items: z.ZodArray<z.ZodObject<{
                    id: z.ZodNumber;
                    quantityGrams: z.ZodNumber;
                    subtotal: z.ZodNumber;
                    cuttingOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    product: z.ZodObject<{
                        id: z.ZodString;
                        name: z.ZodString;
                        tamilName: z.ZodString;
                    }, "strip", z.ZodTypeAny, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }, {
                        id: string;
                        name: string;
                        tamilName: string;
                    }>;
                }, "strip", z.ZodTypeAny, {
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
            }, "strip", z.ZodTypeAny, {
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
            400: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    updateOrderStatus: {
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PATCH";
        body: z.ZodObject<{
            status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
        }, "strip", z.ZodTypeAny, {
            status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
        }, {
            status: "PENDING" | "CONFIRMED" | "CUTTING" | "PACKING" | "OUT_FOR_DELIVERY" | "DELIVERED" | "CANCELLED";
        }>;
        path: "/orders/:id/status";
        responses: {
            200: z.ZodObject<{
                id: z.ZodString;
                customerName: z.ZodString;
                phone: z.ZodString;
                totalAmount: z.ZodNumber;
                status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: z.ZodEnum<["COD", "UPI"]>;
                paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: z.ZodNullable<z.ZodString>;
                deliveryAddress: z.ZodString;
                pincode: z.ZodString;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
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
            404: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
    getOrdersByPhone: {
        pathParams: z.ZodObject<{
            phone: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            phone: string;
        }, {
            phone: string;
        }>;
        method: "GET";
        path: "/orders/customer/:phone";
        responses: {
            200: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                customerName: z.ZodString;
                phone: z.ZodString;
                totalAmount: z.ZodNumber;
                status: z.ZodEnum<["PENDING", "CONFIRMED", "CUTTING", "PACKING", "OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"]>;
                paymentMethod: z.ZodEnum<["COD", "UPI"]>;
                paymentStatus: z.ZodEnum<["PENDING", "PAID", "FAILED"]>;
                transactionId: z.ZodNullable<z.ZodString>;
                deliveryAddress: z.ZodString;
                pincode: z.ZodString;
                createdAt: z.ZodString;
            }, "strip", z.ZodTypeAny, {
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
        pathParams: z.ZodObject<{
            id: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            id: string;
        }, {
            id: string;
        }>;
        method: "PATCH";
        body: z.ZodObject<{
            cancelledBy: z.ZodEnum<["CUSTOMER", "ADMIN"]>;
            reason: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            cancelledBy: "ADMIN" | "CUSTOMER";
            reason?: string | undefined;
        }, {
            cancelledBy: "ADMIN" | "CUSTOMER";
            reason?: string | undefined;
        }>;
        path: "/orders/:id/cancel";
        responses: {
            200: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            400: z.ZodObject<{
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
