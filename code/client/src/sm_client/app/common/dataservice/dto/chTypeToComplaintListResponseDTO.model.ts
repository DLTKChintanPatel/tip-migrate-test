import { BaseDTO } from '../dto/baseDTO.model';
import { ChTypeToComplaintDTO } from '../dto/chTypeToComplaintDTO.model';
export interface ChTypeToComplaintListResponseDTO extends BaseDTO {
    chTypeToComplaintList?: ChTypeToComplaintDTO[];
}