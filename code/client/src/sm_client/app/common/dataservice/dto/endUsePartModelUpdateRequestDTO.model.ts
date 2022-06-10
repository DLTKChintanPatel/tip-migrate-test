import { BaseRequestDTO } from './baseRequestDTO.model';
import { GModelNumber } from '../domain/gModelNumber.model';

export interface EndUsePartModelUpdateRequestDTO extends BaseRequestDTO{
    endUsePartModel?: GModelNumber;
    isNew?: boolean;
    commentText?: string;
    commentEdited?: boolean;
    isReactivating?: boolean;
}