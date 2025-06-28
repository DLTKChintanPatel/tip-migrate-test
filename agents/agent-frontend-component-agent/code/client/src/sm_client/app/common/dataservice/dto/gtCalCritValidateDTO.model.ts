import { GtCalCriteria } from '../domain/gtCalCriteria.model';
export interface GtCalCritValidateDTO extends GtCalCriteria {
    validCrit?: string;
}