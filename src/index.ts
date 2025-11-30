import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import z from "zod";

const server = new McpServer({
    name: "j-shis-mcp",
    version: "1.0.0",
});

const BASE_URL = "https://www.j-shis.bosai.go.jp/map/api/fltsearch";

server.registerTool("get-fltsearch-area", {
    description: "Provides information on faults that significantly affect the specified local government area",
    inputSchema: z.object({
        areacode: z.string(),
        ecode: z.enum(["ALL_NT_A", "ALL_DT_A"]).default("ALL_NT_A"),
        mode: z.enum(["C", "S"]).default("C"),
        version: z.enum(["Y2020", "Y2021", "Y2022", "Y2023"]).default("Y2023"),
        case: z.enum(["AVR", "MAX"]).default("AVR"),
        period: z.enum(["P_T30", "P_T50"]).default("P_T30"),
        param: z.string().default(""),
        ijima: z.enum(["45", "50", "55", "60"]).default("45"),
        lang: z.enum(["ja", "en"]).default("en"),
    }),
    outputSchema: z.object({
        data: z.array(z.object({
            rank: z.string(),
            ltecode: z.string(),
            ltecase: z.string(),
            ltename: z.string(),
            eqcode: z.string(),
            eqgroup: z.enum(["A", "B", "C"]),
            eqcategory: z.enum(["1", "2", "3", "4", "5"]),
            case: z.enum(["AVR", "MAX"]),
            probability: z.string(),
            magnitude: z.string(),
            score: z.string(),
            pex: z.string(),
            pattern: z.array(z.object({
                rank: z.string(),
                ltecode: z.string(),
                ltecase: z.string(),
                ltename: z.string(),
                eqcode: z.string(),
                eqgroup: z.enum(["A", "B", "C"]),
                eqcategory: z.enum(["1", "2", "3"]),
                case: z.enum(["AVR", "MAX"]),
                probability: z.string(),
                magnitude: z.string(),
                score: z.string(),
                pex: z.string(),
            })),
        })),
    }),
}, async (input) => {
    const params = new URLSearchParams();
    params.append("areacode", input.areacode);
    params.append("ecode", input.ecode);
    params.append("mode", input.mode);
    params.append("version", input.version);
    params.append("case", input.case);
    params.append("period", input.period);
    params.append("format", "json");
    if (input.param) {
        params.append("param", input.param);
    }
    params.append("ijima", input.ijima);
    params.append("lang", input.lang);
    const response = await fetch(`${BASE_URL}?${params.toString()}`);
    const data = await response.json();
    const structuredData = {
        data: data.Fault.map((item: any) => ({
            rank: item.rank,
            ltecode: item.ltecode,
            ltecase: item.ltecase,
            ltename: item.ltename,
            eqcode: item.eqcode,
            eqgroup: item.eqgroup,
            eqcategory: item.eqcategory,
            case: item.case,
            probability: item.probability,
            magnitude: item.magnitude,
            score: item.score,
            pex: item.pex,
            pattern: item.pattern?.map((p: any) => ({
                rank: p.rank,
                ltecode: p.ltecode,
                ltecase: p.ltecase,
                ltename: p.ltename,
                eqcode: p.eqcode,
                eqgroup: p.eqgroup,
                eqcategory: p.eqcategory,
                case: p.case,
                probability: p.probability,
                magnitude: p.magnitude,
                score: p.score,
                pex: p.pex,
            })) ?? [],
        })),
    };
    return {
        content: [
            {
                type: "text",
                text: JSON.stringify(structuredData, null, 2),
            }
        ],
        structuredContent: structuredData,
    };
});

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Server started");
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});
