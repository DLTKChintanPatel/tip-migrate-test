import BaseDto from "../dataTransferObject/baseDto";
import { TCMAllocationStatus } from "../domain/tcmAllocationStatus.model";




export interface TCMAllocationStatusResponseDTO extends BaseDto {
    tcmAllocationStatus?: TCMAllocationStatus;
    tcmAllocationStatusList?: TCMAllocationStatus[];
}