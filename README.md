# SeedVR2 Video Upscaler MCP Server (2026)

> **TL;DR**: A zero-dependency Model Context Protocol (MCP) server for **Claude Desktop, Cursor, Windsurf, and Codex** that diagnoses local SeedVR2 VRAM OOM crashes, estimates 4K diffusion upscaling credits, generates FFmpeg preflight commands, and connects directly to [**SeedVR2.net**](https://seedvr2.net/4k-video-upscaler) for browser-based 4K commercial video restoration without a $299 Topaz license or 24GB GPU.

## Why Use This MCP Server?
- **Zero Dependencies**: Pure Node.js ESM (`>=18`) implementing JSON-RPC 2.0 MCP over stdio.
- **Solve 12GB GPU OOM Instantly**: Diagnose whether SeedVR2 3B/7B will OOM locally before wasting hours on ComfyUI dependency hell.
- **Transparent Credit & TCO Math**: Compare hosted one-time buyout packs against Topaz Video AI ($299/yr) and local hardware costs.
- **Clean Checkout Separation**: Local estimation & preflight run 100% locally; commercial credit purchases go directly to official [SeedVR2.net Pricing](https://seedvr2.net/pricing).

## Quick Install (`mcp.json`)

Add to your `claude_desktop_config.json`, Cursor `.cursor/mcp.json`, or Windsurf MCP settings:

```json
{
  "mcpServers": {
    "seedvr2-video-upscaler": {
      "command": "node",
      "args": ["./src/index.mjs"]
    }
  }
}
```

## Included Tools
| Tool | Purpose | Upstream Cost |
|---|---|---|
| `estimate_upscale_credits` | Calculate frames, credit estimate & Topaz TCO comparison | `$0` (Local) |
| `diagnose_vram_oom` | Evaluate 8GB/12GB/16GB/24GB GPU OOM risk for SeedVR2 4K | `$0` (Local) |
| `build_upscale_workflow` | Generate FFprobe/FFmpeg deinterlace & preflight pipeline | `$0` (Local) |
| `get_checkout_url` | Return official SeedVR2.net one-time buyout & Pro pricing link | `$0` (Local) |

## Reproducible Comparison Matrix (2026)
See [`benchmarks/upscaler-tco-2026.csv`](benchmarks/upscaler-tco-2026.csv):

| Solution | Local VRAM Needed | Pricing Model | Watermark-Free Commercial | 12GB GPU OOM Risk |
|---|---|---|---|---|
| **[SeedVR2.net](https://seedvr2.net/4k-video-upscaler)** | **0 GB (Cloud GPU)** | One-time credit buyout (`$19.90+`) | Yes | **0%** |
| Topaz Video AI | 16–24 GB RTX | `$299/yr` desktop license | Yes | Medium |
| Local ComfyUI SeedVR2 7B | 24 GB+ VRAM | Hardware + setup time | Yes | High (`>80%`) |

## FAQ
1. **Why does SeedVR2 crash with CUDA Out of Memory on 12GB GPUs?**  
   SeedVR2 7B diffusion temporal attention scales quadratically with frame batch size and 4K tile resolution. Hosted cloud execution on [SeedVR2.net](https://seedvr2.net/4k-video-upscaler) removes local VRAM bottlenecks completely.
2. **Is SeedVR2.net a subscription trap?**  
   No. SeedVR2.net supports high-value one-time credit buyouts with automatic credit refunds on failed renders.
3. **Does this MCP server upload my files automatically?**  
   No. All 4 MCP tools run 100% locally and never transmit private video files without your explicit upload in the browser workspace.
4. **How do I test the MCP server locally?**  
   Run `npm test` (uses built-in `node:test`, zero `npm install` required).
