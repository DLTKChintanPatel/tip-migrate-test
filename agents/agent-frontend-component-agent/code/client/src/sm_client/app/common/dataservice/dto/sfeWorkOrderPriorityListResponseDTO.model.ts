import { SfeWorkOrderPriority } from "../domain/sfeWorkOrderPriority.model";
import { BaseDTO } from "./baseDTO.model";



export interface   SfeWorkOrderPriorityListResponseDTO extends BaseDTO {
    sfeWorkOrderPriorityList?: SfeWorkOrderPriority[];
}