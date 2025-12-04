import { BaseInterface } from "./baseInterface.model";



export interface FmeRecord extends BaseInterface {
     fmesn?: number;
     fmenumber?: string;
     fmeStatus?: string;
     fmeWhoResp?: string;
     fmeDeptResp?: string;
     fmeType?: string;
     typeRev?: number;
     fmeStyle?: string;
     fmeRev?: string;
     fmeSummary?: string;
     fmePo?: string;
     fmeLn?: number;
     releaseNum?: number;
     fmeSupPn?: string;
     fmeSupplier?: string;
     siteCode?: string;
     fmeDateCreat?: Date;
     mfgPartNumber?: string;
     fmePn?: string;
     fmePnRev?: string;
     fmeCommodity?: string;
     fmeModelNumber?: string;
     fmePartCriticality?: string;
     fmeMslLevel?: string;
     productGroup?: string;
     productSubgroup?: string;
     alternate?: string;
     fmeContract?: string;
     fmeProject?: string;
     fmePriority?: string;
     fmeProgramcode?: string;
     fmeDrawNum?: string;
     fmeDrawRev?: string;
     planner?: string;
     fmeBuyer?: string;
     fmeInspector?: string;
     whoModified?: string;
     dateModified?: Date;
     customerNumber?: string;
     salesOrderNumber?: string;
     salesOrderLineNumber?: string;
     dueDate?: Date;
     fmeExtension?: Date;
     scheduleStatus?: string;
     category?: string;
     owner?: string;
     processingMtsn?: number;
     processingAttachGrp?: number;
     isProcessingTextRevised?: string;
     isProcessingAttachRevised?: string;
     taskPlanComplete?: string;
     taskPlanCompletedBy?: string;
     taskPlanDateCompleted?: Date;
     approvalMtsn?: number;
     attachGrpAppr?: number;
     isApprovalTextRevised?: string;
     isApprovalAttachmentRevised?: string;
     fmeDocumentCompleted?: string;
     closureMtsn?: number;
     closureAttachmentGrp?: number;
     isClosureTextRevised?: string;
     isClosureAttachmentRevised?: string;
     processDateWp?: Date;
     processDateAppr?: Date;
     processDateWcl?: Date;
     processDateCls?: Date;
     nextEscDate?: Date | string;
     lastEscLoginid?: string;
     businessUnit?: string;
     revision?: number;
     fmeRecordPk?: number;

     //Non-DB fields
     customerName?: string;

}