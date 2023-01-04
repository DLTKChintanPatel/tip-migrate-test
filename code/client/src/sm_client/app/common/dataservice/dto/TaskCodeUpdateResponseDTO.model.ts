import BaseDto from "../dataTransferObject/baseDto";
import { NcTaskCode } from "../domain/ncTaskCode.model";



export interface TaskCodeUpdateResponseDTO extends BaseDto {
    taskRecord?: NcTaskCode;
}