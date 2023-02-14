import { BaseDTO } from '../dto/baseDTO.model';
import { SaveIpCriteriaRequestDTO } from '../dto/saveIpCriteriaRequestDTO.model';
export interface UploadIpCriteriaResponseDTO extends BaseDTO {
    ipCriteriaList?: SaveIpCriteriaRequestDTO[];
}