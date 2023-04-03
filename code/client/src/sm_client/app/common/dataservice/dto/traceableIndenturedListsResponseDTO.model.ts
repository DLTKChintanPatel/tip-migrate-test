import { BaseDTO } from '../dto/baseDTO.model';
import { Nonconform } from '../domain/nonconform.model';
import { IPInspectRecord } from '../dto/iPInspectRecord.model';
import { RiRecord } from '../domain/riRecord.model';
import { TestInspectDTO } from '../dto/testInspectDTO.model';
import { WorkOrderOperationsListResponseDTO } from '../dto/workOrderOperationsListResponseDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
export interface TraceableIndenturedListsResponseDTO extends BaseDTO {
    ncList?: Nonconform[];
    ipList?: IPInspectRecord[];
    riList?: RiRecord[];
    tiList?: TestInspectDTO[];
    routerList?: WorkOrderOperationsListResponseDTO;
    serialRelation?: GSerialAssign;
}