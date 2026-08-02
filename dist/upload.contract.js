"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadContract = void 0;
const core_1 = require("@ts-rest/core");
const zod_1 = require("zod");
const c = (0, core_1.initContract)();
exports.uploadContract = c.router({
    uploadImage: {
        method: "POST",
        path: "/upload",
        contentType: "multipart/form-data",
        body: zod_1.z.any(),
        responses: {
            200: zod_1.z.object({
                imageUrl: zod_1.z.string(),
            }),
            400: zod_1.z.object({
                message: zod_1.z.string(),
            }),
            500: zod_1.z.object({
                message: zod_1.z.string(),
            }),
        },
    },
});
