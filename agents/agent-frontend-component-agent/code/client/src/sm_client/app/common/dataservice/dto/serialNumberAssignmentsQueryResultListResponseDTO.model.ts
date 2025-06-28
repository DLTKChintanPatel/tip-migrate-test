import { BaseDTO } from '../dto/baseDTO.model';
import { SerialNumberAssignmentsQueryResultObj } from '../dto/serialNumberAssignmentsQueryResultObj.model';
export interface SerialNumberAssignmentsQueryResultListResponseDTO extends BaseDTO {
    serialNumberAssignmentList?: SerialNumberAssignmentsQueryResultObj[];
}