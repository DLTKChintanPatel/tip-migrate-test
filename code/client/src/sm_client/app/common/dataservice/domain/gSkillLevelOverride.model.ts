import { BaseInterface } from "./baseInterface.model";

export interface GSkillLevelOverride extends BaseInterface {
     modLinkFrom?: string;
     modLinkPk?: number;
     modLinkRev?: number;
     overrideMtsn?: number;
     overrideAttachmentGrp?: number;
     whoApproved?: string;
     overriddenFor?: string;
     dateApproved?: Date;
     businessUnit?: string;
}