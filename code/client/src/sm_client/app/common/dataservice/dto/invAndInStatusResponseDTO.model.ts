import { BaseDTO } from '../dto/baseDTO.model';
export interface InvAndInStatusResponseDTO extends BaseDTO {
    statuses?: string[];
    defaultStatus?: string;
}