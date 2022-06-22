import { BaseInterface } from './baseInterface.model';

export class GPartCriticality implements BaseInterface {
    gpartCriticalityPk?: number;
    partCriticalityCode?: string;
    partCriticalityDesc?: string;
    RStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}