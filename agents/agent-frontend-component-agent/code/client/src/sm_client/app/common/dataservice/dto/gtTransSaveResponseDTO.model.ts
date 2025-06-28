import { BaseDTO } from '../dto/baseDTO.model';
import { GtTransRecordDTO } from '../dto/gtTransRecordDTO.model';
export interface GtTransSaveResponseDTO extends BaseDTO {
    gtTransRecord?: GtTransRecordDTO;
}