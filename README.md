# J-SHIS MCP Server

A Model Context Protocol (MCP) server that provides access to the Japan Seismic
Hazard Information Station (J-SHIS) API for querying fault information affecting
local government areas in Japan.

## Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the project:
   ```bash
   npm run build
   ```

## Configuration

To use this MCP server with Cursor or other MCP-compatible clients, add it to
your MCP configuration file (typically `~/.cursor/mcp.json`):

```json
{
    "mcpServers": {
        "j-shis-mcp": {
            "command": "node",
            "args": ["/path/to/j-shis-mcp/dist/index.js"]
        }
    }
}
```

Make sure to replace `/path/to/j-shis-mcp` with the actual path to this project.

## Usage

The server provides a single tool: `get-fltsearch-area`

### Tool: `get-fltsearch-area`

Provides information on faults that significantly affect the specified local
government area.

#### Parameters

| Parameter  | Type   | Required | Default      | Description                                                 |
| ---------- | ------ | -------- | ------------ | ----------------------------------------------------------- |
| `areacode` | string | Yes      | -            | Local government area code                                  |
| `ecode`    | enum   | No       | `"ALL_NT_A"` | Earthquake code type: `"ALL_NT_A"` or `"ALL_DT_A"`          |
| `mode`     | enum   | No       | `"C"`        | Analysis mode: `"C"` (combined) or `"S"` (single)           |
| `version`  | enum   | No       | `"Y2023"`    | Data version: `"Y2020"`, `"Y2021"`, `"Y2022"`, or `"Y2023"` |
| `case`     | enum   | No       | `"AVR"`      | Case type: `"AVR"` (average) or `"MAX"` (maximum)           |
| `period`   | enum   | No       | `"P_T30"`    | Time period: `"P_T30"` (30 years) or `"P_T50"` (50 years)   |
| `param`    | string | No       | `""`         | Additional parameters (optional)                            |
| `ijima`    | enum   | No       | `"45"`       | Ijima parameter: `"45"`, `"50"`, `"55"`, or `"60"`          |
| `lang`     | enum   | No       | `"en"`       | Language: `"ja"` (Japanese) or `"en"` (English)             |

## References

- [J-SHIS Official Website](https://www.j-shis.bosai.go.jp/)
