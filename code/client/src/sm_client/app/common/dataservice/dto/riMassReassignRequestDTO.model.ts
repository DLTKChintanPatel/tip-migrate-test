import { RequestDTO } from '../dto/requestDTO.model';
import { ReceivingInspectionRecordDTO } from '../dto/receivingInspectionRecordDTO.model';
export interface RiMassReassignRequestDTO extends RequestDTO {
    loginid?: string;
    businessUnit?: string;
    riRecordDtoList?: ReceivingInspectionRecordDTO[];
}