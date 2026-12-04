import fs from "node:fs";
import path from "node:path";

const sourcePath = path.join(
  "node_modules",
  "@capgo",
  "capacitor-social-login",
  "android",
  "src",
  "main",
  "java",
  "ee",
  "forgr",
  "capacitor",
  "social",
  "login",
  "GoogleProvider.java",
);

const source = fs.readFileSync(sourcePath, "utf8");
const marker = "Signal Club: return the verified ID token without the extra authorization step.";
if (source.includes(marker)) process.exit(0);

const target = [
  "                    GoogleIdTokenCredential googleIdTokenCredential = GoogleIdTokenCredential.createFrom(credential.getData());",
  "                    ListenableFuture<AuthorizationResult> future = getAuthorizationResult(forceRefreshToken);",
].join("\n");

const replacement = [
  "                    GoogleIdTokenCredential googleIdTokenCredential = GoogleIdTokenCredential.createFrom(credential.getData());",
  "                    if (this.mode == GoogleProviderLoginType.ONLINE) {",
  `                        // ${marker}`,
  "                        resultObj.put(\"profile\", user);",
  "                        resultObj.put(\"idToken\", googleIdTokenCredential.getIdToken());",
  "                        resultObj.put(\"responseType\", \"online\");",
  "                        response.put(\"result\", resultObj);",
  "                        call.resolve(response);",
  "                        return;",
  "                    }",
  "                    ListenableFuture<AuthorizationResult> future = getAuthorizationResult(forceRefreshToken);",
].join("\n");

if (!source.includes(target)) {
  throw new Error("Could not find the expected Google authorization block in capacitor-social-login 6.0.1.");
}

fs.writeFileSync(sourcePath, source.replace(target, replacement));
