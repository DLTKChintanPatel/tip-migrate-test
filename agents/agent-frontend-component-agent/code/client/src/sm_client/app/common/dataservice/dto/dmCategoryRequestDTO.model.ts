import { DmCatToAprovals } from '../domain/dmCatToAprovals.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface DMCategoryRequestDTO extends BaseRequestDTO{
    dmCategoryPk?: number;
    dmCategory?: string;
    businessUnit?: string;
    dmCategoryDesc?: string;
    forceLoginidUse?: string;
    appliesToDmViewer?: string;
    dmType?: string;
    rstatus?: string;
    isDeleted?: boolean;
    dmCatToAprovalsList?: (DmCatToAprovals)[];
}