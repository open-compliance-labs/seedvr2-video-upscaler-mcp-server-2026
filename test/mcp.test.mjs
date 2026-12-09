import test from "node:test";
import assert from "node:assert/strict";
import { handleJsonRpc, TOOLS } from "../src/index.mjs";

test("MCP initialize & tools/list respond with valid JSON-RPC 2.0", async () => {
  const init = await handleJsonRpc({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
  assert.equal(init.result.protocolVersion, "2024-11-05");
  const list = await handleJsonRpc({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} });
  assert.equal(list.result.tools.length, TOOLS.length);
  assert.ok(TOOLS.length >= 4);
});

test("MCP tools/call executes estimate_upscale_credits cleanly", async () => {
  const res = await handleJsonRpc({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: { name: "estimate_upscale_credits", arguments: {"duration_seconds": 30, "source_height": 720, "target_height": 2160} },
  });
  assert.equal(res.result.isError, undefined);
  const parsed = JSON.parse(res.result.content[0].text);
  assert.ok(parsed && typeof parsed === "object");
});

test("MCP get_checkout_url returns official checkout link", async () => {
  const res = await handleJsonRpc({
    jsonrpc: "2.0",
    id: 4,
    method: "tools/call",
    params: { name: "get_checkout_url", arguments: {} },
  });
  const parsed = JSON.parse(res.result.content[0].text);
  assert.ok(parsed.checkout_url.startsWith("https://"));
});
