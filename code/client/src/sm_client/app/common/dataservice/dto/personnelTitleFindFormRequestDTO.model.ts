
import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface PersonnelTitleFindFormRequestDTO extends BaseRequestDTO {
    personnelTitle?: string;
    personnelTitleDesc?: string;
    businessUnit?: string;
}