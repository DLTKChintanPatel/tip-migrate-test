import { SnEventPartNumberRel } from '../domain/snEventPartNumberRel.model';
export interface EventPartNumberRelDTO extends SnEventPartNumberRel {
    partDesc?: string;
    controlTypeHours?: string;
    controlTypeUse?: string;
    lifeLimitHours?: string;
    lifeLimitUse?: string;
}