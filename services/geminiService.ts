// AI services disabled for static portfolio release
export const rewriteContent = async (text: string): Promise<string> => text;
export const isAiAvailable = (): boolean => false;
export const createPortfolioChat = () => null;
