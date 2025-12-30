import { BaseDTO } from '../dto/baseDTO.model';
import { SnUpperLevel } from '../domain/snUpperLevel.model';
import { AssignedSerialNumberForWorkOrderDTO } from '../dto/assignedSerialNumberForWorkOrderDTO.model';
import { RiTransactDTO } from '../dto/riTransactDTO.model';
import { SnBomUpper } from '../domain/snBomUpper.model';
import { SerialDTO } from '../dto/serialDTO.model';
export interface TcCreateResponseDTO extends BaseDTO {
    snUpperLevelList?: SnUpperLevel[];
    assignedSerialNumberList?: AssignedSerialNumberForWorkOrderDTO[];
    receiverSerialNumberList?: RiTransactDTO[];
    invalidSerialList?: string[];
    askToContinue?: boolean;
    snBomUpperList?: SnBomUpper[];
    ulPartRev?: string;
    assignedTransectionList?: SerialDTO[];
}