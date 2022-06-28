import { BaseInterface } from "./baseInterface.model";



export interface GOperation extends BaseInterface {
     GOperationPk?: number;
     operationCode?: string;
     operationDesc?: string;
     passFail?: string;
     warnOfOpenNc?: string;
     allowProWOpennc?: string;
     allowModsByUsr?: string;
    operationOffset?: number;
     operationOrder?: number;
     RStatus?: string;
     defectPopupSn?: number;
     appliesToIp?: string;
     appliesToRouting?: string;
     appliesToNc?: string;
     appliesToSpc?: string;
     businessUnit?: string;
     useAsDevhistRec?: string;
     preventIfPriorIncomplete?: string;
     whoModified?: string;
     dateModified?: Date;
     snPopupType?: string;
     attachmentGrpTemplate?: number;
     routeCode?: string;
     reqToolUsage?: string;
     minToolsRequired?: number;
     limitConfigAccess?: string;
     hostMrpType?: string;
     hostOrganization?: string;
     hostLastImportDate?: Date;
     launchExternalType?: string;
     opControlFromHost?: string;
     opControlInspection?: string;
     opControlManufacturing?: string;
     opControlOsp?: string;
     revision?: number;
     customPopupRevision?: number;
     reworkStep?: string;
     useForFaiProcessing?: string;
     reqSfeWitness?: string;
     planNumber?: number;
     planRevision?: number;
     planApprovalStatus?: string;
     commonOperation?: string;
     approvalMtsn?: number;
     attachGrpAppr?: number;
     allowProcessPreReleaseTcm?: string;
     allowGroupOpCompletion?: string;
     appliesToMfg?: string;
     appliesToTc?: string;
     cloneAssociatedSpecInst?: string;
     approvalGroup?: string;
     allowEditPieceLevelData?: string;
     witnessEmailTemplt?: string;
     inspectApprovalGrp?: string;
     actionItemEmailTemplt?: string;
     alwProcOpenActionItem?: string;

     isAttachmentGrpTemplateRevised;
     customDataCaptureEnabled;
     planningApprovalType;
     GOperationHistPk;
}