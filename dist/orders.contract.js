"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ordersContract = exports.CancelOrderSchema = exports.CreateOrderInputSchema = exports.CreateOrderItemSchema = exports.updateOrderStatusSchema = exports.singleOrderSchema = exports.orderSchema = exports.orderItemSchema = exports.paymentMethodSchema = exports.paymentStatusSchema = exports.orderStatusSchema = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.orderStatusSchema = zod_1.z.enum([
    "PENDING",
    "CONFIRMED",
    "CUTTING",
    "PACKING",
    "OUT_FOR_DELIVERY",
    "DELIVERED",
    "CANCELLED",
]);
exports.paymentStatusSchema = zod_1.z.enum([
    "PENDING",
    "PAID",
    "FAILED",
]);
exports.paymentMethodSchema = zod_1.z.enum([
    "COD",
    "UPI",
]);
exports.orderItemSchema = zod_1.z.object({
    id: zod_1.z.number(),
    quantityGrams: zod_1.z.number(),
    subtotal: zod_1.z.number(),
    cuttingOption: zod_1.z.string().nullish(),
    product: zod_1.z.object({
        id: zod_1.z.string(),
        name: zod_1.z.string(),
        tamilName: zod_1.z.string(),
    }),
});
exports.orderSchema = zod_1.z.object({
    id: zod_1.z.string(),
    customerName: zod_1.z.string(),
    phone: zod_1.z.string(),
    totalAmount: zod_1.z.number(),
    status: exports.orderStatusSchema,
    paymentMethod: exports.paymentMethodSchema,
    paymentStatus: exports.paymentStatusSchema,
    transactionId: zod_1.z.string().nullable(),
    deliveryAddress: zod_1.z.string(),
    pincode: zod_1.z
        .string()
        .regex(/^\d{6}$/, "Invalid pincode"),
    createdAt: zod_1.z.string(),
});
exports.singleOrderSchema = exports.orderSchema.extend({
    items: zod_1.z.array(exports.orderItemSchema),
});
exports.updateOrderStatusSchema = zod_1.z.object({
    status: exports.orderStatusSchema,
});
exports.CreateOrderItemSchema = zod_1.z.object({
    productId: zod_1.z.string().uuid(),
    quantityGrams: zod_1.z.number().int().positive(),
    cuttingOption: zod_1.z.string().max(50).optional(),
});
exports.CreateOrderInputSchema = zod_1.z.object({
    customer: zod_1.z.object({
        name: zod_1.z.string().max(100),
        phoneNumber: zod_1.z.string().min(10).max(15),
        email: zod_1.z.string().email().optional().or(zod_1.z.literal("")),
    }),
    deliveryAddress: zod_1.z.string().min(10),
    pincode: zod_1.z.string().length(6),
    paymentMethod: exports.paymentMethodSchema,
    items: zod_1.z.array(exports.CreateOrderItemSchema).min(1),
    transactionId: zod_1.z.string().nullable(),
});
exports.CancelOrderSchema = zod_1.z.object({
    cancelledBy: zod_1.z.enum([
        "CUSTOMER",
        "ADMIN",
    ]),
    reason: zod_1.z.string().optional(),
});
exports.ordersContract = c.router({
    getOrders: {
        method: "GET",
        path: "/orders",
        query: zod_1.z.object({
            search: zod_1.z.string().optional(),
            status: exports.orderStatusSchema.optional(),
        }),
        responses: {
            200: zod_1.z.array(exports.orderSchema),
        },
    },
    getOrderById: {
        method: "GET",
        path: "/orders/:id",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        responses: {
            200: exports.singleOrderSchema,
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
    createOrder: {
        method: "POST",
        path: "/orders",
        body: exports.CreateOrderInputSchema,
        responses: {
            201: exports.singleOrderSchema,
            400: zod_1.z.object({ message: zod_1.z.string() }),
        },
    },
    updateOrderStatus: {
        method: "PATCH",
        path: "/orders/:id/status",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        body: exports.updateOrderStatusSchema,
        responses: {
            200: exports.orderSchema,
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
    getOrdersByPhone: {
        method: "GET",
        path: "/orders/customer/:phone",
        pathParams: zod_1.z.object({
            phone: zod_1.z.string(),
        }),
        responses: {
            200: zod_1.z.array(exports.orderSchema),
        },
    },
    cancelOrder: {
        method: "PATCH",
        path: "/orders/:id/cancel",
        pathParams: zod_1.z.object({
            id: zod_1.z.string(),
        }),
        body: exports.CancelOrderSchema,
        responses: {
            200: zod_1.z.object({
                message: zod_1.z.string(),
            }),
            400: zod_1.z.object({
                message: zod_1.z.string(),
            }),
            404: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
});
