import { BaseInterface } from './baseInterface.model';

export class GPartCriticality implements BaseInterface {
    gPartCriticalityPk?: number;
    partCriticalityCode?: string;
    partCriticalityDesc?: string;
    rStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}