import type { SettingsValues } from "@kaneo/plugin-sdk/server";
import type { Kaneo } from "./context.js";
import { OutlineError } from "./outline-client.js";
import type { settings } from "./settings.js";

export type OutlineConfig = {
  baseUrl: string;
  apiToken: string;
  defaultCollectionId?: string;
};

type WorkspaceSettings = SettingsValues<typeof settings>;

export function resolveOutlineConfig(
  kaneo: Kaneo,
  workspaceSettings: WorkspaceSettings,
): OutlineConfig {
  const apiToken = workspaceSettings.apiToken.trim();
  if (!apiToken) {
    throw new OutlineError(
      "Outline is not configured for this workspace. An admin needs to add the Outline URL and API token under Settings > Workspace > Plugins.",
      503,
      "not_configured",
    );
  }

  const baseUrl =
    workspaceSettings.baseUrl?.trim() || kaneo.options.defaultBaseUrl;
  const defaultCollectionId =
    workspaceSettings.defaultCollectionId?.trim() || undefined;

  return { baseUrl, apiToken, defaultCollectionId };
}
