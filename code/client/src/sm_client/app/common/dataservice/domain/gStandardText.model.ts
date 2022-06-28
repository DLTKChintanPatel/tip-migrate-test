import { BaseInterface } from "./baseInterface.model";

export interface GStandardText extends BaseInterface {
    GStandardTextPk?: number;
    uniquesn?: number;
    shortDesc?: string;
    standardTextMtsn?: number;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    attachmentGrp?: number;
    appliesToAmCriteria?: string;
    appliesToAmResult?: string;
    appliesToGtCriteria?: string;
    appliesToGtResult?: string;
    appliesToRiCriteria?: string;
    appliesToRiResult?: string;
    appliesToIpCriteria?: string;
    appliesToIpResult?: string;
    attachmentGrpTemplate?: number;
    appliesToIpFaiScope?: string;
    appliesToSnTestInsp?: string;
    appliesToChProduct?: string;
    appliesToChComplaint?: string;
    appliesToChEval?: string;
    appliesToChCause?: string;
    appliesToChClose?: string;
    appliesToCaDiscrepancy?: string;
    appliesToCaCause?: string;
    appliesToCaFollowup?: string;
    RStatus?: string;
    standartText?: string;
    // non db field
    // messagenum?: string;
    // standMessMtsn?: number;
}