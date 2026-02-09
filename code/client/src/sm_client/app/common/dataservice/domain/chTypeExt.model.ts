import { BaseInterface } from "./baseInterface.model";

export interface ChTypeExt extends BaseInterface {
     chTypePk?: number;
     businessUnit?: string;
     typeCode?: string;
     useEmailForCh?: string;
     notiTempltEscalation?: string;
     notiTempltWarnUser?: string;
     notiTempltReassigned?: string;
     typeRev?: number;
     allowAssociationExistingCa?: string;
     reqApprRejectReason?: string;
     reqApprRejectComment?: string;
}