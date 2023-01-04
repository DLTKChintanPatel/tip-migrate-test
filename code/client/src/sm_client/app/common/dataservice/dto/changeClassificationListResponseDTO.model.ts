import {BaseDTO} from "./baseDTO.model";
import {CmChangeClassification} from "../domain/cmChangeClassification.model";

export interface ChangeClassificationListResponseDTO extends BaseDTO {
    changeClassificationRecordList?: CmChangeClassification [];
}