import { BaseDTO } from '../dto/baseDTO.model';
import { NcGeneralProcessDataDTO } from '../dto/ncGeneralProcessDataDTO.model';
export interface ProcessListResponseDTO extends BaseDTO {
    processList?: NcGeneralProcessDataDTO[];
}