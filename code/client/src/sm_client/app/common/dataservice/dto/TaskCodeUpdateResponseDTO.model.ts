import { NcTaskCode } from "../domain/ncTaskCode.model";
import { BaseDTO } from "./baseDTO.model";



export interface TaskCodeUpdateResponseDTO extends BaseDTO {
    taskRecord?: NcTaskCode;
}