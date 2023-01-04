import { BaseDTO } from './baseDTO.model';
import { GBinLocationCodes } from '../domain/gBinLocationCodes.model';

export interface BinLocationUpdateResponseDTO extends BaseDTO {
    binRecord?: GBinLocationCodes;
}