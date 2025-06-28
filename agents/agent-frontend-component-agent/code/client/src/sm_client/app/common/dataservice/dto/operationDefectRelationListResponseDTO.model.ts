import { BaseDTO } from '../dto/baseDTO.model';
import { OperationDefectRelationDTO } from '../dto/operationDefectRelationDTO.model';
export interface OperationDefectRelationListResponseDTO extends BaseDTO {
    defectRelationList?: OperationDefectRelationDTO[];
}