
import { TCMAllocationStatus } from "../domain/tcmAllocationStatus.model";
import { BaseDTO } from "./baseDTO.model";
import { TCMAllocationStatusDTO } from "./tcmAllocationStatusDTO.model";



export interface TCMAllocationStatusListResponseDTO extends BaseDTO {
    allocationStatusList?: TCMAllocationStatus[];
    allocationStatusRecords?: TCMAllocationStatusDTO[];
    isDefaultNewAllocInParent?: String;
}