import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEWitnessTransRequestDTO extends BaseDTO {
    isSerialized?: boolean;
    workOrder?: string;
    businessUnit?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    quantity?: number;
    serialNums?: string[];
    witnessId?: string;
    witnessAttachmentGroup?: number;
}