import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface GTaskPLanTemplateListRequestDTO extends BaseRequestDTO {
     templateName?: string;
     templateDesc?: string;
     appliesToDM?: string;
     appliesToAPQ?: string;
     RStatus?: string;
     appliesToCM?: string;
}