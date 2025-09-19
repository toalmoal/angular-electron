/* SystemJS module definition */
declare const nodeModule: NodeModule;

declare module '*.json' {
  const value: any;
  export default value;
}

interface NodeModule {
  id: string;
}

interface Window {
  process: any;
  require: any;
}
