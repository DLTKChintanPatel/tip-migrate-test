import { BaseDTO } from '../dto/baseDTO.model';
import { AmCommToCrit } from '../domain/amCommToCrit.model';
export interface AmCommToCritSaveOrUpdateRequestDTO extends BaseDTO {
    auditCommodityCodeToCommonCritList?: AmCommToCrit[];
    commRefNum?: string;
    businessUnit?: string;
    parentBusinessUnit?: string;
    allowQueryLbuCodeMaint?: string;
    loginId?: string;
    activateCriterias?: boolean;
}