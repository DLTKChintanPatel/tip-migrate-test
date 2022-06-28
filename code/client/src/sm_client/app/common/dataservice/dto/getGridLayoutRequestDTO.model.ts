import { BaseDTO } from "./baseDTO.model";


export interface GetGridLayoutRequestDTO extends BaseDTO {
     loginId?: string;
     moduleId?: string;
     screenName?: string;
     configName?: string;
     businessUnit?: string;
     whereFrom?: string;
}