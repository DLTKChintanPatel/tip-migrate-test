import {BaseDTO} from "./baseDTO.model";
import {AcExportClassification} from "../domain/acExportClassification.model";

export interface AcExportClassificationSaveResponeDTO extends BaseDTO {
    exportClassificationRecord?: (AcExportClassification) ;
}