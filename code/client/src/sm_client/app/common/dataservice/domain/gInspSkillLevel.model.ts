
import { BaseInterface } from "./baseInterface.model";

export interface  GInspSkillLevel extends BaseInterface {
     GInspSkillLevelPk?: number;
     skillLevel?: string;
     skillDesc?: string;
     appliesToRi?: string;
     appliesToIp?: string;
     appliesToGt?: string;
     appliesToAm?: string;
     businessUnit?: string;
     frequencyType?: string;
     frequency?: number;
     whoModified?: string;
     dateModified?: Date;
     skillLevelMtsn?: number;
     attachmentGrp?: number;
     appliesToSn?: string;
     revision?: number;
     appliesToTm?: string;
     skillSortCode?: string;
     trainingType?: string;
     trainingTypeCode?: string;
      initTrainingFreq?: number;
     initTrainingFreqType?: string;
     refreshReq?: string;
     refreshFreq?: number;
     refreshFreqType?: string;
     refreshGrace?: number;
     refreshTrainDurFreq?: number;
     refreshTrainDurFreqType?: string;
     testingReq?: string;
     gradeReq?: string;
     gradeParams?: string;
     certificateReq?: string;
     attachmentGrp2?: number;
     skillTrainMtsn?: number;
     appliesToNc?: string;
     classesReq?: string;
     appliesToCa?: string;
     skillClass?: string;
     RStatus?: string;
    //NonDbField
     prereqSkill?: string;
     isAttachmentRevised?: string;
     isCommentTextRevised?: string;
     commentText?: string;
     isTrainingTextRevised?: string;
     trainingText?: string;
    
}