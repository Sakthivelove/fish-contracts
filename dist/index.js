"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.expressRouterContract = exports.contract = void 0;
const core_1 = require("@ts-rest/core");
const auth_contract_1 = require("./auth.contract");
const products_contract_1 = require("./products.contract");
const orders_contract_1 = require("./orders.contract");
const dashboard_contract_1 = require("./dashboard.contract");
const inventory_contract_1 = require("./inventory.contract");
const customers_contract_1 = require("./customers.contract");
const reports_contract_1 = require("./reports.contract");
const upload_contract_1 = require("./upload.contract");
const c = (0, core_1.initContract)();
// Single source of truth for every route across backend, frontend,
// and mobile.
//
// Use this one in the frontend/mobile ts-rest client, and for
// OpenAPI/Swagger generation — it includes every route, including
// /upload.
exports.contract = c.router({
    ...auth_contract_1.authContract,
    ...products_contract_1.productsContract,
    ...orders_contract_1.ordersContract,
    ...dashboard_contract_1.dashboardContract,
    ...inventory_contract_1.inventoryContract,
    ...customers_contract_1.customersContract,
    ...reports_contract_1.reportsContract,
    ...upload_contract_1.uploadContract,
});
// Backend-only: the /upload route is implemented as a plain
// multer/multipart Express route (see backend/src/server.ts), not
// through ts-rest's request handling, so it can't be part of the
// router object passed to createExpressEndpoints(). Use this
// (everything except uploadContract) for that call specifically.
exports.expressRouterContract = c.router({
    ...auth_contract_1.authContract,
    ...products_contract_1.productsContract,
    ...orders_contract_1.ordersContract,
    ...dashboard_contract_1.dashboardContract,
    ...inventory_contract_1.inventoryContract,
    ...customers_contract_1.customersContract,
    ...reports_contract_1.reportsContract,
});
__exportStar(require("./auth.contract"), exports);
__exportStar(require("./products.contract"), exports);
__exportStar(require("./orders.contract"), exports);
__exportStar(require("./dashboard.contract"), exports);
__exportStar(require("./inventory.contract"), exports);
__exportStar(require("./customers.contract"), exports);
__exportStar(require("./reports.contract"), exports);
__exportStar(require("./upload.contract"), exports);
