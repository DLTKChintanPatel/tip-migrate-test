import {BaseDTO} from "./baseDTO.model";
import {GProcessCode} from "../domain/gProcessCode.model";

export interface GetProcessCodesResponseDTO extends BaseDTO {
    processCodeList?: (GProcessCode) [];
}