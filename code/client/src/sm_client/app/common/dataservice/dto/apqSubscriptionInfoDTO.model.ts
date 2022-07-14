import { ApqSubscriptionRelation } from '../domain/apqSubscriptionRelation.model';
export interface ApqSubscriptionInfoDTO extends ApqSubscriptionRelation {
    firstName?: string;
    lastName?: string;
    deptNum?: string;
    deptName?: string;
    personnelTitle?: string;
    phone?: string;
    phoneExtension?: string;
    email?: string;
}