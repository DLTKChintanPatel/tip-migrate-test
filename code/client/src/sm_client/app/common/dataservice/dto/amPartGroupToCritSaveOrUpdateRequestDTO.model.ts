
import { AmPgrpToCrit } from '../domain/amPgrpToCrit.model';
import { BaseInterface } from '../domain/baseInterface.model';

export interface AmPartGroupToCritSaveOrUpdateRequestDTO extends BaseInterface{
    auditPgrpToCommonCritList?: AmPgrpToCrit[];
    partGroup?: string;
    loginId?: string;
    activateCriterias?: boolean;
}