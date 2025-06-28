import { DomainBase } from '../domain/domainBase.model';
export interface GExportImportLog extends DomainBase {
    gexportImportLogPk?: number;
    logDate?: string;
    logTrace?: string;
    logLevel?: number;
    businessUnit?: string;
}