import {BaseDTO} from "./baseDTO.model";
import {GWorkOrderType} from "../domain/gWorkOrderType.model";

export interface WorkOrderTypeListResponseDTO extends BaseDTO{
    workRecordList?: GWorkOrderType [];
}