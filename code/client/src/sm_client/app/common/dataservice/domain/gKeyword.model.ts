import { BaseInterface } from "./baseInterface.model";

export interface GKeyword extends BaseInterface {
    gkeywordPk?: number;
    keyword?: string;
    appliesToDm?: string;
    businessUnit?: string;
    appliesToDmViewer?: string;
    rstatus?: string;
    whoModified?: string;
    dateModified?: Date;
}