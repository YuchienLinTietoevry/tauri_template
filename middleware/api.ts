import { InvokeArgs, InvokeOptions, invoke as tauriInvoke, isTauri } from "@tauri-apps/api/core";
import { webInvoke } from '../backend/web';

async function invoke<T>(cmd: string, args?: InvokeArgs, options?: InvokeOptions): Promise<T> {
  let invoke = isTauri() ? tauriInvoke : webInvoke;
  return invoke(cmd, args, options);
}

export { invoke };
