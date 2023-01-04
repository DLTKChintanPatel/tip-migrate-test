import { BaseRequestDTO } from './baseRequestDTO.model';
import { GClassCode } from '../domain/gClassCode.model';

export interface ClassCodeUpdateRequestDTO extends BaseRequestDTO {
    classCode?: GClassCode;
    isNew?: boolean;
    isReactivating?: boolean;
}