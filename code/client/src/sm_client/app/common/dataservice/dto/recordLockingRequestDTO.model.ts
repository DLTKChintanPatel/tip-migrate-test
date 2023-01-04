import { BaseDTO } from '../dto/baseDTO.model';
export interface RecordLockingRequestDTO extends BaseDTO {
    lockSN?: number;
    moduleCode?: string;
    loginId?: string;
    lockValue?: string;
    businessUnit?: string;
}