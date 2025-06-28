import { BaseDTO } from './baseDTO.model';
import { GBinLocationCodes } from '../domain/gBinLocationCodes.model';


export interface BinLocationListResponseDTO extends BaseDTO {
    binRecordList?: (GBinLocationCodes) [];
   
}