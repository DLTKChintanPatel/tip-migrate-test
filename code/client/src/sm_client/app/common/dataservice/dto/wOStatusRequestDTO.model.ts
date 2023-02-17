import { BaseDTO } from '../dto/baseDTO.model';
export interface WOStatusRequestDTO extends BaseDTO {
    businessUnit?: string;
    masterBusinessUnit?: string;
    orderNum?: string;
    operation?: string;
    stepOrder?: string;
    subStepOrder?: string;
    serials?: string[];
    partNum?: string;
    repairOrderView?: boolean;
    isSerialized?: boolean;
}