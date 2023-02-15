import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChProductComplaintDTO } from '../dto/chProductComplaintDTO.model';
export interface ChProductComplaintListDTO extends ChBaseDTO {
    chProductComplaint?: ChProductComplaintDTO[];
}