import { BaseDTO } from "./baseDTO.model";
import { GDefectCodes } from "../domain/gDefectCodes.model";

export interface DefectCodeUpdateResponseDTO extends BaseDTO {
    defectRecord?: GDefectCodes;
}