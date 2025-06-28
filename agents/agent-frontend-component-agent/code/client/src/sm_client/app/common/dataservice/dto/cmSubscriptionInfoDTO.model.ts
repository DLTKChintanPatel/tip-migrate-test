import { CmSubscriptionRelation } from '../domain/cmSubscriptionRelation.model';
export interface CmSubscriptionInfoDTO extends CmSubscriptionRelation {
    firstName?: string;
    lastName?: string;
    deptNum?: string;
    deptName?: string;
    personnelTitle?: string;
    phone?: string;
    phoneExtension?: string;
    email?: string;
}