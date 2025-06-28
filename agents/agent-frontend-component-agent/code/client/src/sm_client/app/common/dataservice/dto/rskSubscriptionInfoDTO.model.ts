import { RskSubscriptionRelation } from '../domain/rskSubscriptionRelation.model';
export interface RskSubscriptionInfoDTO extends RskSubscriptionRelation {
    firstName?: string;
    lastName?: string;
    deptNum?: string;
    deptName?: string;
    personnelTitle?: string;
    phone?: string;
    phoneExtension?: string;
    email?: string;
}