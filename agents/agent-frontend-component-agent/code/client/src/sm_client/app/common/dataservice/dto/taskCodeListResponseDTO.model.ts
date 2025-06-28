import { NcTaskCode } from "../domain/ncTaskCode.model";
import { BaseDTO } from "./baseDTO.model";



export interface TaskCodeListResponseDTO extends BaseDTO{
    taskRecordList?: NcTaskCode[];
}