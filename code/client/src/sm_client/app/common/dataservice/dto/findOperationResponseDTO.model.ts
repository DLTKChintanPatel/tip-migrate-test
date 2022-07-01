import { BaseDTO } from "./baseDTO.model";
import { GOperation } from "../domain/gOperation.model";



export interface FindOperationResponseDTO extends BaseDTO {
    operationList?: GOperation[];
}