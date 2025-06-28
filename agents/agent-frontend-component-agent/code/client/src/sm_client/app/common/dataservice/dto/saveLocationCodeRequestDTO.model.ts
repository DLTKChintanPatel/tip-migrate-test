import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLocationCodes } from '../domain/gLocationCodes.model';
export interface SaveLocationCodeRequestDTO extends BaseRequestDTO {
    locCode?: GLocationCodes;
    isNew?: boolean;
    isReactivating?: boolean;
}