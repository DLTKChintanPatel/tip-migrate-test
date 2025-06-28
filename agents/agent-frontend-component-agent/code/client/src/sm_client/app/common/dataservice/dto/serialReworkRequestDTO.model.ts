import { BaseDTO } from '../dto/baseDTO.model';
export interface SerialReworkRequestDTO extends BaseDTO {
    serialNums?: string[];
    partNumber?: string;
    operation?: string;
    businessUnit?: string;
    stepOrder?: number;
    stepOrderSub?: number;
}