import {BaseDTO} from "./baseDTO.model";
import {GWorkOrderType} from "../domain/gWorkOrderType.model";

export interface WorkOrderTypeUpdateResponseDTO extends BaseDTO{
    workRecord?: GWorkOrderType;
}