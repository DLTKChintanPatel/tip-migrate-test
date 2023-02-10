import { BaseDTO } from '../dto/baseDTO.model';
import { SaveDeleteRiSpecCritRequestDTO } from '../dto/saveDeleteRiSpecCritRequestDTO.model';
export interface UploadRiCriteriaResponseDTO extends BaseDTO {
    riCriteriaList?: SaveDeleteRiSpecCritRequestDTO[];
}