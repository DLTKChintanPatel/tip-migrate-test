import { FmeType } from "../domain/fmeType.model";
import { BaseDTO } from "./baseDTO.model";



export interface FmeTypeListResponseDTO extends BaseDTO {
    fmeTypeList?: FmeType[];
}