import { PurchasingDetailUpdatePo } from '../domain/purchasingDetailUpdatePo.model';
export interface PurchasingDetailUpdateRequestDTO {
    purchasingDetailRecord?: PurchasingDetailUpdatePo;
    rStatus?: string;
    masterBusinessUnit?: string;
    businessUnit?: string;
    activateOutboundPoRouting?: string;
    newRouteCode?: string;
    newInspRequired?: string;
    rStatusNeedsUpdate?: string;
    newPlanningStatus?: string;
    purchaseNotesMtsn?: number;
    purchaseNotes?: string;
    purchaseNotesChanged?: boolean;
    attachmentGrp?: number;
    isAttachmentRevised?: string;
    loginId?: string;
}