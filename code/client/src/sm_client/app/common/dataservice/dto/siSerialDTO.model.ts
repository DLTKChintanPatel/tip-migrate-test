import { BaseDTO } from '../dto/baseDTO.model';
export interface SiSerialDTO extends BaseDTO {
    serialNum?: string;
    mrpStatus?: string;
    dateTransact?: string;
    riTransactSn?: number;
    riNcsn?: number;
    aTraceCode?: string;
}