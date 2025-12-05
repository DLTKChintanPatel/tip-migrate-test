import { StgBase } from '../domain/StgBase.model';
export interface StgCommon extends StgBase {
    id?: number;
    transactionType?: string;
    hostImportedAt?: Date;
    hostModifiedAt?: Date;
    hostMrpType?: string;
    hostOrganization?: string;
}