import { GSamplePlans } from '../domain/gSamplePlans.model';
export interface GSamplePlansDTO extends GSamplePlans {
    revisedBy?: string;
    dateRevised?: string;
}