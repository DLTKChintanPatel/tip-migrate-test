import {BaseRequestDTO} from "./baseRequestDTO.model";
import {GWorkOrderType} from "../domain/gWorkOrderType.model";

export interface WorkOrderTypeUpdateRequestDTO extends BaseRequestDTO{
    workRecord?: GWorkOrderType;
    isNew?: boolean;
}