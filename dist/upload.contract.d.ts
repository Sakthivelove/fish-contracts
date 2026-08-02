import { z } from "zod";
export declare const uploadContract: {
    uploadImage: {
        method: "POST";
        contentType: "multipart/form-data";
        body: z.ZodAny;
        path: "/upload";
        responses: {
            200: z.ZodObject<{
                imageUrl: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                imageUrl: string;
            }, {
                imageUrl: string;
            }>;
            400: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
            500: z.ZodObject<{
                message: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                message: string;
            }, {
                message: string;
            }>;
        };
    };
};
