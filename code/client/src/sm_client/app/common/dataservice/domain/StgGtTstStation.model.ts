import { StgBase } from '../domain/StgBase.model';
export interface StgGtTstStation extends StgBase {
    stgGtTstStationPk?: number;
    toolNum?: string;
    subToolNum?: string;
    whoModified?: string;
    dateModified?: Date;
    reasonModified?: string;
    hostLastImportDate?: Date;
    hostMrpType?: string;
}