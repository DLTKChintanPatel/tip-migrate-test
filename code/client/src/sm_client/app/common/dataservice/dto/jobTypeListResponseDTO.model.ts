import { TmJobCode } from "../domain/tmJobCode.model";
import { BaseDTO } from "./baseDTO.model";

export interface JobTypeListResponseDTO extends BaseDTO {
    jobCodeList?: TmJobCode[];
}