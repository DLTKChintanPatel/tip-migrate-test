import {BaseRequestDTO} from "./baseRequestDTO.model";
import {CmChangeClassification} from "../domain/cmChangeClassification.model";

export interface ChangeClassificationUpdateRequestDTO extends BaseRequestDTO {
    changeClassificationRecord?: CmChangeClassification;
    isNew?: boolean;
    isReactivating?: boolean;
}