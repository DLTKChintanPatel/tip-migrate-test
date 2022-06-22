import { BaseInterface } from "./baseInterface.model";

export interface GKeyword extends BaseInterface {
    GKeywordPk?: number;
    keyword?: string;
    appliesToDm?: string;
    businessUnit?: string;
    appliesToDmViewer?: string;
    RStatus?: string;
    whoModified?: string;
    dateModified?: Date;
}