import { DomainBase } from '../domain/domainBase.model';
export interface GtPwadmin extends DomainBase {
    gtPwadminPk?: number;
    acGtsn?: number;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    stkRoomChecking?: string;
    editClosedCal?: string;
    businessUnit?: string;
    editInventoryFields?: string;
    editContractFields?: string;
    allowToolTypeTransfer?: string;
    insertCriteria?: string;
    allowEditClosedPm?: string;
    allowCalibrationInspection?: string;
    allowPreventMaint?: string;
    allowEditInvLastAccounted?: string;
    allowSubToolDeletion?: string;
    allowEditDueDate?: string;
    allowMaintainRecalcStatus?: string;
    allowPrintCert?: string;
    allowEditRecalcDueDate?: string;
    allowEditCalPf?: string;
    limitRepairToCurrGtype?: string;
    allowEditViewTransaction?: string;
    alwRvrsRvsCal?: string;
    alwRvrsRvsPm?: string;
}