import { BaseDTO } from './baseDTO.model';

export interface AssetRepairRequestDTO extends BaseDTO {
    toolNum?: string;
    repairStartDate?: string;
    repairHrs?: string;
    repairEndDate?: string;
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
    isNew?: boolean;
    isCommentModified?: string;
    commentText?: string;
    ncNumber?: string;
    ncStatus?: string;
    stockRoom?: string;
    warningAccepted?: string [];
    continueWithoutValidation?: boolean;
    categoryCode?: string;
    isDeletingOrReactivating?: boolean;
}