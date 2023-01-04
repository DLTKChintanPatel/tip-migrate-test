import { BaseDTO } from "./baseDTO.model";



export interface StandardRemarkRequestDTO extends BaseDTO {
     businessUnit?: string;
     masterBusinessUnit?: string;
     module?: string;
     shortDesc?: string;
}