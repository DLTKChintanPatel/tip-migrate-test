import { GridLayoutDTO } from "./gridLayoutDTO.model";



export interface GridConfigDTO extends GridLayoutDTO {
     
     isPublic?: boolean;
     securityGroups?: string[];
     businessUnit?: string;
     whereFrom?: string;
}