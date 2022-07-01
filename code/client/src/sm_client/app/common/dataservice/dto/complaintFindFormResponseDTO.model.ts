import { BaseDTO } from "./baseDTO.model";
import { ChComplaintFindFormDTO } from './chComplaintFindFormDTO.model';

export interface ComplaintFindFormResponseDTO extends BaseDTO {
    complaintList?: (ChComplaintFindFormDTO)[];
}