import fs from "fs";
import path from "path";

const ROOT = __dirname;

const MODIFIED = path.join(ROOT, "Modified_Vanilla_Files");
const CUSTOM = path.join(ROOT, "Custom_Mod_Files");
const OUTPUT_DIR = path.join(ROOT, "Generated");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "GameObjectFiles.xml");

// -----------------------------
// Helpers
// -----------------------------

function getAllXmlFiles(dir: string, baseDir = dir): string[] {
    if (!fs.existsSync(dir)) return [];

    const entries = fs.readdirSync(dir, { withFileTypes: true });

    let files: string[] = [];

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);

        if (entry.isDirectory()) {
            files = files.concat(getAllXmlFiles(fullPath, baseDir));
        } else if (entry.isFile() && entry.name.endsWith(".xml")) {
            const relative = path.relative(baseDir, fullPath).replace(/\\/g, "/");
            files.push(relative);
        }
    }

    return files;
}

// Extract vanilla list from existing GameObjectFiles.xml (optional but powerful)
function parseVanillaList(xmlPath: string): string[] {
    if (!fs.existsSync(xmlPath)) return [];

    const content = fs.readFileSync(xmlPath, "utf-8");

    const matches = [...content.matchAll(/<File>(.*?)<\/File>/g)];

    return matches
        .map(m => m[1])
        .filter(f =>
            !f.startsWith("Custom_Mod_Files/") &&
            !f.startsWith("Modified_Vanilla_Files/") &&
            !f.startsWith("Generated/")
        );
}

// -----------------------------
// Main logic
// -----------------------------

const overrides = new Map<string, string>();

// 1. Scan overrides (these replace vanilla files)
const modifiedFiles = getAllXmlFiles(MODIFIED);
for (const file of modifiedFiles) {
    overrides.set(path.basename(file), `Modified_Vanilla_Files/${file}`);
}

// 2. Scan custom mod files (always included)
const customFiles = getAllXmlFiles(CUSTOM).map(f =>
    `Custom_Mod_Files/${f}`
);

// 3. Load vanilla list from existing XML
const vanillaSource = path.join(ROOT, "GameObjectFiles.xml");
const vanillaFiles = parseVanillaList(vanillaSource);

// 4. Resolve final list
const finalFiles: string[] = [];

// Add custom files first
finalFiles.push(...customFiles);

// Process vanilla with override logic
for (const v of vanillaFiles) {
    const fileName = path.basename(v);

    if (overrides.has(fileName)) {
        finalFiles.push(overrides.get(fileName)!);
    } else {
        finalFiles.push(v);
    }
}

// -----------------------------
// Output XML
// -----------------------------

const xml = [
    `<Game_Object_Files>`,
    ``,
    `    <!-- Generated Mod Files -->`,
    ...finalFiles.map(f => `    <File>${f}</File>`),
    ``,
    `</Game_Object_Files>`
].join("\n");

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

fs.writeFileSync(OUTPUT_FILE, xml, "utf-8");

console.log("GameObjectFiles.xml generated successfully!");
console.log(`Output: ${OUTPUT_FILE}`);