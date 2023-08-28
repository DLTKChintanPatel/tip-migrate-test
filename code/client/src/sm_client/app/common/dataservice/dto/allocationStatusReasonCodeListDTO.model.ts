import { TCMAllocationStatusReasonCode } from '../domain/tcmAllocationStatusReasonCode.model';
import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface AllocationStatusReasonCodeListDTO extends BaseRequestDTO {
    allocationStatusReasonCodeList?: TCMAllocationStatusReasonCode[];
    isDeleting?: boolean;
}