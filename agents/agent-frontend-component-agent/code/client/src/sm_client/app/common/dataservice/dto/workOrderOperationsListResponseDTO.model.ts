import { BaseDTO } from '../dto/baseDTO.model';
import { WorkOrderOperationsResponseDTO } from '../dto/workOrderOperationsResponseDTO.model';
import { SFEToolUsageDTO } from '../dto/sFEToolUsageDTO.model';
import { OpCritRequiredTools } from '../domain/opCritRequiredTools.model';
import { WorkOrderOperationStepModifiedResponseDTO } from '../dto/workOrderOperationStepModifiedResponseDTO.model';
import { ActionItem } from '../domain/actionItem.model';
export interface WorkOrderOperationsListResponseDTO extends BaseDTO {
    workOrderOperationsList?: WorkOrderOperationsResponseDTO[];
    sfeToolUsage?: SFEToolUsageDTO[];
    requiredToolsList?: OpCritRequiredTools[];
    operationListModifiedNotApproved?: WorkOrderOperationStepModifiedResponseDTO[];
    stepsThatAreChangedInApprovedChangeEvent?: WorkOrderOperationStepModifiedResponseDTO[];
    actionItemList?: ActionItem[];
}