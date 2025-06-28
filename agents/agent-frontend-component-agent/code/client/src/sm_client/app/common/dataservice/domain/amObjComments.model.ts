import { BaseInterface } from "./baseInterface.model";

export class AmObjComments implements BaseInterface {
    shortDesc?: string;
    objCommentMtsn?: number;
    amObjCommentsPk?: number;
    uniquesn?: number;
    dateModified?: string;
    whoModified?: string;
    rStatus?: string;
    businessUnit?: string;
}