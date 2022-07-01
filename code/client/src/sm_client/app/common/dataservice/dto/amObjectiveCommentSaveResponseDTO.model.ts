import { BaseDTO } from "./baseDTO.model";
import { AmObjComments } from "../domain/amObjComments.model"; 

export interface AmObjectiveCommentSaveResponseDTO extends BaseDTO {
    objectiveComment?: (AmObjComments) [];
}