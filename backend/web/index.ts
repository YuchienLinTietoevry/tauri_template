import { InvokeArgs, InvokeOptions } from "@tauri-apps/api/core";

import { greet } from "./cmd/greet";

// Define types for InvokeArgs and InvokeOptions as per Tauri's API
export type WebCommand<T> = (args?: InvokeArgs, options?: InvokeOptions) => Promise<T>;

const commands: Record<string, WebCommand<any>> = {
  greet: greet
};

async function webInvoke<T>(cmd: string, args?: InvokeArgs, options?: InvokeOptions): Promise<T> {
  const command = commands[cmd];
  if (command) {
    return command(args, options) as Promise<T>;
  } else {
    throw new Error(`Web command "${cmd}" not found.`);
  }
}

export { webInvoke };
