import { BaseDTO } from '../dto/baseDTO.model';
import { DmAppr } from '../domain/dmAppr.model';
export interface DmApprResponseListDTO extends BaseDTO {
    dmApprList?: DmAppr[];
}