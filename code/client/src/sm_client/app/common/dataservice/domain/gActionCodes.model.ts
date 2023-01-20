import { BaseInterface } from "./baseInterface.model";

export class GActionCodes implements BaseInterface{
    GActionCodesPk?: number;
    actionCode?: string;
    businessUnit?: string;
    actionCodeDesc?: string;
    RStatus?: string;
    isReplacementAction?: string;
    revisedBy?: string;
    dateRevised?: string;
}