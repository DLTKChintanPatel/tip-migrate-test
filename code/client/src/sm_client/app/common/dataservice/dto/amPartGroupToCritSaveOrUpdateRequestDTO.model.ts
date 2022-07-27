import { BaseDTO } from '../dto/baseDTO.model';
import { AmPgrpToCrit } from '../domain/amPgrpToCrit.model';
export interface AmPartGroupToCritSaveOrUpdateRequestDTO extends BaseDTO {
    auditPgrpToCommonCritList?: AmPgrpToCrit[];
    partGroup?: string;
    loginId?: string;
    activateCriterias?: boolean;
}