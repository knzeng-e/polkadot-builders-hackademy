#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CONTRACT_NAME = "@tutorial/community";
const root = process.cwd();
const manifestPath = join(root, "cdm.json");

function fail(message) {
  console.log(`✖ ${message}`);
  process.exitCode = 1;
}

function pass(message) {
  console.log(`✔ ${message}`);
}

function info(message) {
  console.log(`• ${message}`);
}

function readManifest() {
  if (!existsSync(manifestPath)) {
    fail("cdm.json was not found. Run this command from the repository root.");
    return null;
  }

  try {
    return JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (error) {
    fail(`cdm.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

function findCargoManifests(dir) {
  const ignored = new Set([".git", ".cdm", "dist", "node_modules", "target"]);
  const found = [];

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;

    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...findCargoManifests(path));
      continue;
    }

    if (entry.isFile() && entry.name === "Cargo.toml") {
      found.push(path);
    }
  }

  return found;
}

function isH160(value) {
  return typeof value === "string" && /^0x[a-fA-F0-9]{40}$/.test(value);
}

function isAbi(value) {
  return Array.isArray(value) && value.length > 0;
}

const manifest = readManifest();
if (!manifest) process.exit();

const dependencyVersion = manifest.dependencies?.[CONTRACT_NAME];
const contract = manifest.contracts?.[CONTRACT_NAME];
const rootCargoPath = join(root, "Cargo.toml");
const cargoManifests = findCargoManifests(root);
const contractCargo = cargoManifests.find((path) => {
  const content = readFileSync(path, "utf8");
  return (
    content.includes("[package.metadata.cdm]") &&
    content.includes(`package = "${CONTRACT_NAME}"`)
  );
});

console.log("Community shared index verification");
console.log("===================================");

if (dependencyVersion) {
  pass(`${CONTRACT_NAME} is listed in cdm.json dependencies as ${dependencyVersion}.`);
} else {
  fail(`${CONTRACT_NAME} is missing from cdm.json dependencies.`);
}

if (contract) {
  pass(`${CONTRACT_NAME} is listed in cdm.json contracts.`);
} else {
  fail(`${CONTRACT_NAME} is missing from cdm.json contracts.`);
}

if (contract?.source) {
  const sourcePath = join(root, contract.source);
  if (existsSync(sourcePath)) {
    pass(`Contract source exists at ${contract.source}.`);
  } else {
    fail(`Contract source does not exist at ${contract.source}.`);
  }
}

if (existsSync(rootCargoPath)) {
  pass("CDM Cargo workspace root exists at Cargo.toml.");
} else {
  fail("No root Cargo.toml was found. cdm build would no-op in this checkout.");
}

if (contractCargo) {
  pass(`${CONTRACT_NAME} has a CDM package manifest at ${contractCargo.replace(`${root}/`, "")}.`);
} else {
  fail(`${CONTRACT_NAME} has no Cargo.toml with [package.metadata.cdm].`);
}

if (isH160(contract?.address)) {
  pass(`Shared Community contract address: ${contract.address}`);
} else {
  fail(`${CONTRACT_NAME} has no deployed H160 address in cdm.json.`);
}

if (contract && Object.hasOwn(contract, "version")) {
  pass(`Installed contract version: ${contract.version}`);
} else {
  fail(`${CONTRACT_NAME} has no installed version in cdm.json.`);
}

if (isAbi(contract?.abi)) {
  pass(`ABI is present with ${contract.abi.length} entries.`);
} else {
  fail(`${CONTRACT_NAME} has no ABI array in cdm.json.`);
}

if (process.exitCode) {
  console.log("");
  info("The frontend will stay in Local recovery mode until cdm.json has address, version and ABI.");
  info("If cdm build only prints a Root line, convert the contract into a CDM Cargo workspace first.");
  info("From the repository root, use the CDM activation flow:");
  console.log("  npm run contracts:setup");
  console.log("  npm run contracts:account");
  console.log("  npm run contracts:build");
  console.log("  npm run contracts:deploy");
  console.log("  npm run contracts:install");
  console.log("");
  info("Then verify again with:");
  console.log("  npm run verify:community");
  process.exit();
}

console.log("");
pass("Community shared index is configured.");
info("Run npm run build, redeploy the Product, then test cross-account reload from the Community panel.");
