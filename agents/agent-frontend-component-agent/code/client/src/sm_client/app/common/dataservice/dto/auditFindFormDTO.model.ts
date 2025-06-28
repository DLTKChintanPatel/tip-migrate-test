import { BaseInterface } from "../domain/baseInterface.model";

export interface AuditFindFormDTO extends BaseInterface {
    amRecordPk?: number;
    amsn?: number;
    auditType?: string;
    supplier?: string;
    siteCode?: string;
    factoryCode?: string;
    location?: string;
    dateStarted?: string;
    dateCompleted?: string;
    dateModified?: string;
    customerNumber?: string;
    programCode?: string;
    project?: string;
}