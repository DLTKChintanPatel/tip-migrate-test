import { SerialNumberListDTO } from './serialNumberListDTO.model';

export interface OperationCodeFailedDTO {
    operationCode?: string;
    operationCodeDesc?: string;
    stepOrder?: number;
    stepOrderDesc?: string;
    serialList?: (SerialNumberListDTO)[];
    stepOrderSub?: number;
}
