export type { PostType } from './ClapsService.interface';
export { MAX_CLAPS } from './constants';

// Default service instance
import { ApiClapsService } from './ApiClapsService';
export const defaultClapsService = new ApiClapsService();
