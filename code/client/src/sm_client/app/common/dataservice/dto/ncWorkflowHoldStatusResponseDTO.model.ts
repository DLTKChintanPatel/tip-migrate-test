import { BaseDTO } from '../dto/baseDTO.model';
import { NcWorkflowHoldSerialsDTO } from '../dto/ncWorkflowHoldSerialsDTO.model';
export interface NcWorkflowHoldStatusResponseDTO extends BaseDTO {
    serialList?: NcWorkflowHoldSerialsDTO[];
}