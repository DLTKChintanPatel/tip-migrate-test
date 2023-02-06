import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToComplaint } from '../domain/chTypeToComplaint.model';
export interface ChTypeToComplaintSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeToComplaintList?: ChTypeToComplaint[];
}