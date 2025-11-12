import { Trans } from "react-i18next";

import { t } from "i18next";

export function Welcome() {
  return (
    <div>
      {t("welcome.message", { defaultValue: "Hello John" })}
      <Trans i18nKey="description.part1">
        This is a <strong>default</strong> description
      </Trans>
    </div>
  );
}

export default Welcome;
