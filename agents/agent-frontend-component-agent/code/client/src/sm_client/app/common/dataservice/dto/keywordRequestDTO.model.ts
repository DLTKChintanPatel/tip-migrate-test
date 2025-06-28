
import { GKeyword } from '../domain/gKeyword.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface KeywordRequestDTO  extends BaseRequestDTO{
    isNew?: boolean;
    keyword?: string;
    gkeyword?: GKeyword;
    isReactivating?: boolean;
}