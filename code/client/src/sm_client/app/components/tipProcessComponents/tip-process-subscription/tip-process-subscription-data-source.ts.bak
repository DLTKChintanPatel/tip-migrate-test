import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { SubscriptionParentInfo } from "./tip-process-subscription.component";

export interface SubscriptionRelationRecord {
    loginid?: string;
    loginId?: string
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
    firstName?: string;
    lastName?: string;
    deptNum?: string;
    deptName?: string;
    personnelTitle?: string;
    phone?: string;
    phoneExtension?: string;
    email?: string;
}

export interface TipProcessSubscriptionDataSource<T extends SubscriptionRelationRecord, P extends SubscriptionParentInfo> {
    getSubscriptionList(businessUnit: string, parentInfo: P): Promise<T[]>;
    processColumns(commonColumns: TipGridColumn[]): TipGridColumn[];
    getPrimaryKey(record: T): number;
    processNewSubscriptionRecord(record: T, parentInfo: P): T;
    updateSaveSubscriptionRelation(record: T, isNew: boolean, businessUnit: string): Promise<T>;
    deleteSubscriptionRelation(record: T): Promise<any>;
    areSameRecord(recordA: T, recordB: T): boolean;
    setPrimaryKey(record: T, value: number): void;
}