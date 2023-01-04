import { BaseRequestDTO } from "./baseRequestDTO.model";
import { GDefectCodes } from "../domain/gDefectCodes.model";

export interface DefectCodeUpdateRequestDTO extends BaseRequestDTO {
    defectRecord?: GDefectCodes;
    isNew?: boolean;
    isReactivating?: boolean;
}