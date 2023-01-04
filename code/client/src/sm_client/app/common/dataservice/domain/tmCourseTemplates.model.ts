import {BaseInterface} from "./baseInterface.model";

export class TmCourseTemplates implements BaseInterface{
    tmCourseTemplatesPk?: number;
    courseId?: string;
    courseDesc?: string;
    skillLevel?: string;
    courseDurationType?: string;
    courseDuration?: number;
    trainingMethod?: string;
    roomSetup?: string;
    trainingLocation?: string;
    instructorId?: string;
    startTime?: string;
    endTime?: string;
    minAttendees?: number;
    maxAttendees?: number;
    surveyReq?: string;
    followupSurveyReq?: string;
    surveyFreq?: string;
    courseBudget?: number;
    budgetApproved?: string;
    actualCost?: number;
    ctMtsn?: number;
    attachmentGrp?: number;
    businessUnit?: string;
    RStatus?: string;
    whoModified?: string;
    dateModified?: Date;
    testingReq?: string;
    gradeReq?: string;
    certificateReq?: string;
    refresherCourseOnly?: string;
    gradeParams?: string;
    skillLevelDesc?: string;
}