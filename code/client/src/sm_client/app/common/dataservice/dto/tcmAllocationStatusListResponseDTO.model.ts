import BaseDto from "../dataTransferObject/baseDto";
import { TCMAllocationStatus } from "../domain/tcmAllocationStatus.model";
import { TCMAllocationStatusDTO } from "./tcmAllocationStatusDTO.model";



export interface TCMAllocationStatusListResponseDTO extends BaseDto {
    allocationStatusList?: TCMAllocationStatus[];
    allocationStatusRecords?: TCMAllocationStatusDTO[];
    isDefaultNewAllocInParent?: String;
}