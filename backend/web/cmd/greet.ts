import { InvokeArgs, InvokeOptions } from "@tauri-apps/api/core";

function greet(args?: InvokeArgs, options?: InvokeOptions): Promise<string> {
    if (typeof args === 'object' && 'name' in args) {
        return Promise.resolve(`Hello, ${args?.name}! You've been greeted from the Web!`);
    } else {
        throw new Error('Invalid arguments for `greet` command: property `name` missing');
    }
}

export { greet };
