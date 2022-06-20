import { GStandardDisp } from "../domain/gStandardDisp.model";
import { BaseDTO } from "./baseDTO.model";



export interface StandardDispositionListResponseDTO  extends BaseDTO {
    dispositionRecordList?: GStandardDisp[];
}