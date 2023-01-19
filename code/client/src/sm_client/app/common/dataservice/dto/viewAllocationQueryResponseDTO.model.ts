import { BaseDTO } from '../dto/baseDTO.model';
import { ViewAllocationDTO } from '../dto/viewAllocationDTO.model';
export interface ViewAllocationQueryResponseDTO extends BaseDTO {
    viewAllocationList?: ViewAllocationDTO[];
}