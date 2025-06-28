import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface  FindOperationRequestDTO extends BaseRequestDTO {
     operationCode?: string;
     operationDesc?: string;
     launchExternalType?: string;
     reworkStep?: string;
     opControlInspection?: string;
     opControlManufacturing?: string;
     opControlOsp?: string;
     appliesToIp?: string;
     appliesToRouting?: string;
     appliesToNc?: string;
     appliesToSpc?: string;
     appliesToTc?: string;
     appliesToMfg?: string;
     useFactoryToOperation?: string;
     factory?: string;
     filterOpcodeFindForm?: string;
     workOrder?: string;
     onlyLBURecord?: boolean;
     planNumber?: number;
     commonOperation?: string;
     nonUniqueOpcode?: boolean;
     allowGrpOpCompletion?: string;
    launchExternalTypeList? : string[]
}