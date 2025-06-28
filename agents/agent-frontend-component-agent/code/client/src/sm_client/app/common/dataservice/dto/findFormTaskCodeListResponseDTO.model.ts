import { NcTaskCodeDTO } from "../domain/ncTaskCodeDTO.model";
import { BaseDTO } from "./baseDTO.model";

export interface FindFormTaskCodeListResponseDTO extends BaseDTO {
    taskCodeList?: NcTaskCodeDTO[];
}