import {BaseDTO} from "./baseDTO.model";
import {GProcessCode} from "../domain/gProcessCode.model";

export interface GetAmProccessCodeListResponseDTO extends BaseDTO {
    processCodeList?: GProcessCode[];
}