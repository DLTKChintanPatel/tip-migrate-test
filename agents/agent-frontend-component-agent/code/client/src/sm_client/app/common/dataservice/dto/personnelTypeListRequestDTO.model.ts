import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface PersonnelTypeListRequestDTO extends BaseRequestDTO {
    personnelType?: string;
    personnelTypeDesc?: string;
    
}