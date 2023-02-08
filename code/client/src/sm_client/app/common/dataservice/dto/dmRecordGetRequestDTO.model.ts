import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface DmRecordGetRequestDTO extends BaseRequestDTO {
    dmsn?: number;
    rowBu?: string;
    loginId?: string;
    lockRecord?: boolean;
}