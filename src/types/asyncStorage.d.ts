import "@react-native-async-storage/async-storage";

declare module "@react-native-async-storage/async-storage" {
  interface AsyncStorageStatic {
    multiRemove(keys: string[]): Promise<void>;
    multiGet(keys: string[]): Promise<Array<[string, string | null]>>;
    multiSet(keyValuePairs: Array<[string, string]>): Promise<void>;
    getAllKeys(): Promise<string[]>;
  }
}
