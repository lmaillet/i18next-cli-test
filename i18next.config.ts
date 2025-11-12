import { defineConfig } from "i18next-cli";

function handleDefaultValue(locale: string, namespace: string, key: string, value: string) {
  return value || "__STRING_NOT_TRANSLATED__";
}

export default defineConfig({
  locales: ["en"],
  extract: {
    input: [
      '**/*.{js,jsx}',
    ],
    output: "i18n-extract/{{language}}/{{namespace}}.json",
    defaultNS: "tmc-app",
    defaultValue: handleDefaultValue,
    keySeparator: false,
    nsSeparator: false,
    contextSeparator: "_",
    functions: ["t", "*.t"],
    transComponents: ["Trans"],
  },
});
