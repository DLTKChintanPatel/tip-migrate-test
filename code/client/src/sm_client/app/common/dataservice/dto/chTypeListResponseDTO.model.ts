import { ChType } from "../domain/ChType.model";
import { BaseDTO } from "./baseDTO.model";


export interface ChTypeListResponseDTO extends BaseDTO {
    chTypeList?: ChType[];
}