import { BaseDTO } from "./baseDTO.model";
import { AmObjComments } from "../domain/amObjComments.model"; 

export interface AmObjectiveCommentsResponseDTO extends BaseDTO {
    objectiveComments?: (AmObjComments) [];
    maxExceeded?: boolean;
}