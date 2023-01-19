import { BaseDTO } from '../dto/baseDTO.model';
import { GtPwadmin } from '../domain/gtPwadmin.model';
export interface GtAllPwadminRespDTO extends BaseDTO {
    gtPwadminList?: GtPwadmin[];
    gtMotdEnabled?: boolean;
}