import { FmeSubscriptionRelation } from '../domain/fmeSubscriptionRelation.model';
export interface FmeSubscriptionInfoDTO extends FmeSubscriptionRelation {
    firstName?: string;
    lastName?: string;
    deptNum?: string;
    deptName?: string;
    personnelTitle?: string;
    phone?: string;
    phoneExtension?: string;
    email?: string;
}