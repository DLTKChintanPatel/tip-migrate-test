import {BaseDTO} from "./baseDTO.model";
import {AcExportClassification} from "../domain/acExportClassification.model";

export interface AcExportClassificationResponseDTO extends BaseDTO {
    exportClassificationList?: (AcExportClassification) [];
}