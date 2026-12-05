import test from "node:test";import assert from "node:assert/strict";import {classifyApiError} from "./api-diagnostic.mjs";
test("429 de crédito",()=>assert.equal(classifyApiError(429,{error:{code:"credit_balance_exhausted",type:"insufficient_quota"}},null).category,"BILLING_OR_QUOTA"));
test("429 de frequência",()=>assert.deepEqual(classifyApiError(429,{error:{code:"rate_limit_exceeded"}},"30"),{status:429,code:"rate_limit_exceeded",type:"unknown",category:"RATE_LIMIT",retryAfterSeconds:30}));
test("quota prevalece sobre tipo de frequência",()=>assert.equal(classifyApiError(429,{error:{code:"api_key_spend_limit_exceeded",type:"rate_limit_error"}},null).category,"BILLING_OR_QUOTA"));
test("não vaza mensagem nem campos desconhecidos",()=>{const r=JSON.stringify(classifyApiError(429,{error:{code:"secret-example",type:"secret-type",message:"secret-message"}},"secret-header"));assert.ok(!r.includes("secret"));assert.ok(r.includes("UNKNOWN_429"));});
