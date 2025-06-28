import { TCMAllocationStatus } from "../domain/tcmAllocationStatus.model";
import { BaseDTO } from "./baseDTO.model";




export interface TCMAllocationStatusResponseDTO extends BaseDTO {
    tcmAllocationStatus?: TCMAllocationStatus;
    tcmAllocationStatusList?: TCMAllocationStatus[];
}