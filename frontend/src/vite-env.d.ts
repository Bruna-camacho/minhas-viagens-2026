/// <reference types="vite/client" />

declare global {
  interface ViteTypeOptions {
    strictImportMetaEnv: unknown
  }

  interface ImportMetaEnv {
    readonly VITE_API_URL: string
    readonly VITE_GOOGLE_MAPS_API_KEY: string
    readonly VITE_GOOGLE_MAPS_MAP_ID: string
  }
}

export {}
