import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GCommCode } from '../domain/gCommCode.model';
export interface CommCodeUpdateRequestDTO extends BaseRequestDTO {
    commRecord?: GCommCode;
    isNew?: boolean;
    isReactivating?: boolean;
}