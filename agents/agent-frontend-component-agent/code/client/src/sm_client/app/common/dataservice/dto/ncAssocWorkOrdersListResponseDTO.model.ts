import { BaseDTO } from '../dto/baseDTO.model';
import { NcAssocWorkOrder } from '../dto/ncAssocWorkOrder.model';
export interface NcAssocWorkOrdersListResponseDTO extends BaseDTO {
    ncsn?: number;
    businessUnit?: string;
    workOrderList?: NcAssocWorkOrder[];
}