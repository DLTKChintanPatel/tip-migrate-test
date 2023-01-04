import {BaseInterface} from "./baseInterface.model";

export class ExpiredSkillPersonnelIdInfoRespObj implements BaseInterface{
    pisn?: number;
    personnelId?: string;
    loginId?: string;
    firstname?: string;
    firstInitial?: string;
    lastname?: string;
    businessUnit?: string;
    supervisor?: string;
    deptNum?: string;
    inspStampId?: string;
    jobCode?: string;
    dateSkillObtained?: Date;
    dateSkillExpires?: Date;
    dateExtended?: Date;
    reasonModified?: string;
}