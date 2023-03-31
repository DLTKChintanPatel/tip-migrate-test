import { BaseDTO } from '../dto/baseDTO.model';
import { WorkListResults } from '../dto/workListResults.model';
export interface SFSWorkListQueryResponseDTO extends BaseDTO {
    workListResults?: WorkListResults[];
}