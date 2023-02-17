import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SfeBatchLockRequestDTO extends BaseRequestDTO {
    sfeBatchRecordsPk?: number;
    loginId?: string;
    moduleCode?: string;
}