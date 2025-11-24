import { WorkOrderOperationsResponseDTO } from '../dto/workOrderOperationsResponseDTO.model';
import { UpdateWorkOrderOperationStepsRequestDTO } from '../dto/updateWorkOrderOperationStepsRequestDTO.model';
import { SnCustomData } from '../domain/snCustomData.model';
import { ImMaterialAllocation } from '../domain/imMaterialAllocation.model';
export interface WoOperationStepCompletionQtyUpdateRequestDTO {
    currentWoOperationStep?: WorkOrderOperationsResponseDTO;
    nextWoOperationStep?: WorkOrderOperationsResponseDTO;
    workOrderOperationStep?: UpdateWorkOrderOperationStepsRequestDTO;
    serializedWorkOrder?: boolean;
    serialNumbers?: string[];
    customElementsData?: SnCustomData[];
    auditTrailRevision?: number;
    planNumber?: number;
    planRevision?: number;
    batchNumber?: string;
    allocationToCure?: ImMaterialAllocation[];
    forceClose?: boolean;
    groupNumber?: string;
    completionQty?: number;
    scrapQty?: number;
}