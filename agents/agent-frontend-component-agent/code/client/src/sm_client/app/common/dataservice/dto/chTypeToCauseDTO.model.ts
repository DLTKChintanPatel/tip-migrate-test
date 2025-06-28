import { ChTypeToCause } from '../domain/chTypeToCause.model';
export interface ChTypeToCauseDTO extends ChTypeToCause {
    description?: string;
}