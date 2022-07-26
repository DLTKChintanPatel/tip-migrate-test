import { BaseDTO } from '../dto/baseDTO.model';
import { ProcessToDefectRelDTO } from '../dto/processToDefectRelDTO.model';
export interface ProcessDefectDataResponseDTO extends BaseDTO {
    processDefectData?: ProcessToDefectRelDTO[];
}