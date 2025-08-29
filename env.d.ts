declare global {
  namespace NodeJS {
    interface ProcessEnv {
      ANILIST_API_URL: string;
    }
  }
}

export {};
