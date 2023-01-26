import { BaseDTO } from './baseDTO.model';

export interface AssetRepairResponseDTO extends BaseDTO {
    gtRepairPk?: number;
    toolNum?: string;
    repairHrs?: string;
    repairCost?: number;
    repairCode?: string;
    loginid?: string;
    repairMtsn?: number;
    ncsn?: number;
    repairedBy?: string;
    repairSn?: number;
    businessUnit?: string;
    workOrder?: string;
    attachmentGrp?: number;
    gtype?: string;
    replaceByToolNum?: string;
    purchaseOrder?: string;
    ncRequired?: string;
    replaceAction?: string;
    RStatus?: string;
    repairStartDate?: Date;
    repairEndDate?: Date;
    revisedBy?:  string;
    dateRevised?: Date;
    
    //non db fields
    isCommentModified?: string;
    commentText?: string;
    ncNumber?: string;
    ncStatus?: string;
    categoryCode?: string;
}