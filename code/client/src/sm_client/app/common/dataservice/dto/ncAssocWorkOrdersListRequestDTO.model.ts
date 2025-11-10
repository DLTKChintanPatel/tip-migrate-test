import { NcAssocWorkOrder } from '../dto/ncAssocWorkOrder.model';
export interface NcAssocWorkOrdersListRequestDTO {
    ncsn?: number;
    businessUnit?: string;
    workOrder?: string;
    isSerialized?: boolean;
    workOrderList?: NcAssocWorkOrder[];
    traceabilityList?: string[];
    selectedNcLetterLines?: string[];
    ncQtyToAddOrRemove: number;
    associatedWorkOrder?: string;
}