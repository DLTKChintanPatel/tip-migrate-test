import { BaseDTO } from "./baseDTO.model";
import { ApqType } from "../domain/apqType.model";

export interface ApqTypeListResponseDTO extends BaseDTO {
    apqTypeList?: ApqType[];
}