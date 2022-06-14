import BaseDto from "../dataTransferObject/baseDto";
import { NcTaskCode } from "../domain/ncTaskCode.model";



export interface TaskCodeListResponseDTO extends BaseDto {
    taskRecordList?: NcTaskCode[];
}