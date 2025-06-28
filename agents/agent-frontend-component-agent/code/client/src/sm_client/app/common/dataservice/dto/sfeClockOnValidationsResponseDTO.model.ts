import { BaseDTO } from "./baseDTO.model";
import { OperationCodeFailedDTO } from "./operationCodeFailedDTO.model";

export interface SFEClockOnValidationsResponseDTO extends BaseDTO {
    openNcList?: string[];
    compPriorSerial?: Set<String>;
    failedOpList?: OperationCodeFailedDTO[];
}
