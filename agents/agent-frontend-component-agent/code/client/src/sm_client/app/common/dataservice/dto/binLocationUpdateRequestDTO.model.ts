import { BaseRequestDTO } from './baseRequestDTO.model';
import { GBinLocationCodes } from '../domain/gBinLocationCodes.model';

export interface BinLocationUpdateRequestDTO extends BaseRequestDTO {
    binRecord?: GBinLocationCodes;
    isNew?: boolean;
    isReactivating?: boolean;
}