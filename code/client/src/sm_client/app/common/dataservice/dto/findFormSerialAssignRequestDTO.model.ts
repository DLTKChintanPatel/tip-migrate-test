import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface FindFormSerialAssignRequestDTO extends BaseRequestDTO {
     internalSn?: string;
     partNumber?: string;
     workOrder?: string;
     operator?: string;
     dateOfOperation?: Date;
     lastOperation?: string;
     customerSerialNumber?: string;
     assetNumber?: number;
     operationCode?: string;
     stepOrder?: number;
     stepOrderSub?: number;
}