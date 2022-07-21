import { BaseDTO } from '../dto/baseDTO.model';
import { GtMasterResponseDTO } from '../dto/gtMasterResponseDTO.model';
export interface GtMasterResponseListDTO extends BaseDTO {
    gtMasterResponseList?: GtMasterResponseDTO[];
}