import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface GridConfigDTO extends BaseRequestDTO {
     
     isPublic?: boolean;
     securityGroups?: string[];
     businessUnit?: string;
     whereFrom?: string;
}