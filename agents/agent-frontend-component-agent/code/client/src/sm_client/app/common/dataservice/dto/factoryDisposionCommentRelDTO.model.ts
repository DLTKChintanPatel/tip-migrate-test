import { BaseInterface } from "../domain/baseInterface.model";

export interface FactoryDisposionCommentRelDTO extends BaseInterface {
    ncStdDspToFctPk?: number;
    uniquesn?: number;
    shortDesc?: string;
    factoryCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    standDispMtsn?: number;
    attachmentGrp?: number;
    memoText?: string;
    textEdited?: boolean;
}