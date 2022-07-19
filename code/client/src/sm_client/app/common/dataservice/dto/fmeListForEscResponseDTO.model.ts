import { FmeRecord } from "../domain/fmeRecord.model";
import { BaseDTO } from "./baseDTO.model";




export interface FmeListForEscResponseDTO extends BaseDTO {
    fmeList?: FmeRecord[];
}