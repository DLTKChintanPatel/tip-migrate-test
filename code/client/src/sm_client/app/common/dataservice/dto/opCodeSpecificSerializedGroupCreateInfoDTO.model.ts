import { GWorkOrderOperationSteps } from '../domain/gWorkOrderOperationSteps.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
import { WorkOrderOperationsResponseDTO } from '../dto/workOrderOperationsResponseDTO.model';
export interface OpCodeSpecificSerializedGroupCreateInfoDTO {
    workOrderOperationStep?: GWorkOrderOperationSteps;
    minStepSn?: number;
    gSerialAssignList?: GSerialAssign[];
    serializedWorkOrder?: boolean;
    gSerialUnassigned?: string[];
    gSerialSelectedList?: string[];
    workOrder?: GWorkOrders;
    existingGroupsForSerials?: SfeWorkOrderGroups[];
    allStepsInWo?: WorkOrderOperationsResponseDTO[];
}