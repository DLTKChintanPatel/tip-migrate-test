import {BaseDTO} from "./baseDTO.model";
import {CmChangeClassification} from "../domain/cmChangeClassification.model";

export interface ChangeClassificationUpdateResponseDTO extends BaseDTO {
    changeClassificationRecord?: CmChangeClassification;
}