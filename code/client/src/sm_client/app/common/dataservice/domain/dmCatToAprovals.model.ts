import { BaseInterface } from "./baseInterface.model";

export class DmCatToAprovals implements BaseInterface {
    dmCatToAprovalsPk?: number;
    dmCategory?: string;
    approvalGroup?: string;
    asmntOrder?: number;
    approvals?: string;
    notification?: string;
    businessUnit?: string;
    isDelete?: boolean;
}