import { BaseInterface } from "./baseInterface.model";

export interface AmObjComments extends BaseInterface {
    amObjCommentsPk?: number;
    uniquesn?: number;
    shortDesc?: string;
    objCommentMtsn?: number;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
    RStatus?: string;
}