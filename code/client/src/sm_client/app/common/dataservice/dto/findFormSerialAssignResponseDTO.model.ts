import { GSerialAssign } from "../domain/gSerialAssign.model";
import { BaseDTO } from "./baseDTO.model";



export interface FindFormSerialAssignResponseDTO extends BaseDTO {
    serialAssignList?: GSerialAssign[];
}