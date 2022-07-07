import { SfeWorkOrderPriority } from "../domain/sfeWorkOrderPriority.model";
import { BaseDTO } from "./baseDTO.model";



export interface SfeWorkOrderPriorityUpdateResponseDTO extends BaseDTO {
    sfeWorkOrderPriority?: SfeWorkOrderPriority
}