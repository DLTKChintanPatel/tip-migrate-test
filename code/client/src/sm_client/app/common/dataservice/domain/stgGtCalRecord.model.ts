import { Buffer } from 'exceljs';
import { StgMasterBase } from '../domain/stgMasterBase.model';
export interface StgGtCalRecord extends StgMasterBase {
    stgGtCalRecordId?: number;
    toolNum?: string;
    startDate?: Date;
    completeDate?: Date;
    calDueDate?: Date;
    nextCalDate?: Date;
    endLoginid?: string;
    calComplete?: string;
    certificateNum?: string;
    ncsn?: number;
    calPassFail?: string;
    calRecordMemoText?: string;
    calAdjReq?: string;
    attachmentFileName?: string;
    fileAttachment?: Buffer[];
    vNumber?: string;
    startedBy?: string;
    whoModified?: string;
    dateModified?: Date;
    pmType?: string;
    temperature?: number;
    humidity?: number;
    calType?: string;
    pmComplete?: string;
    siteCode?: string;
}