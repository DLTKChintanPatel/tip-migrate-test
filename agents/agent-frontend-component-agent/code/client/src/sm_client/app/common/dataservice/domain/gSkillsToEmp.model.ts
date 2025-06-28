import { BaseInterface } from "./baseInterface.model";



export interface GSkillsToEmp extends BaseInterface {
     GSkillsToEmpPk?: number;
     gskillsToEmpPk?: number;
     skillLevel?: string;
     loginid?: string;
     businessUnit?: string;
     dateSkillObtained?: Date;
     dateSkillExpires?: Date;
     RStatus?: string;
     revision?: number;
     dateExtended?: Date;
     reasonModified?: string;
     dateModified?: Date;
     whoModified?: string;
     testScore?: string;
     dateTested?: Date;
     testResult?: string;
     skillRelMtsn?: number;
     attachmentGrp?: number;
     nextEscDate?: Date | string;
     lastEscLoginid?: string;
     pisn?: number;
     skillReq?: string;
     courseOfStudy?: string;
     schoolName?: string;
     dateAttended?: string;
     documentAchieved?: string;
     designationAchieved?: string;
     escsn?: number;
     origBusinessUnit?: string;
    //non dbfields
     commentText?: string;
     isCommentTextRevised?: string;
}