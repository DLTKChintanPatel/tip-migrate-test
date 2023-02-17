import { ChProductDTO } from '../dto/chProductDTO.model';
import { ChComplaintDTO } from '../dto/chComplaintDTO.model';
export interface ChProductComplaintDTO {
    product?: ChProductDTO;
    complaint?: ChComplaintDTO;
}