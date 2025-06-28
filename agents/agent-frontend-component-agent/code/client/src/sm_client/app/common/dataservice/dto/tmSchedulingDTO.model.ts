
export interface TmSchedulingDTO {
    tmClassSchedulePk?: number;
    classScheduleSn?: number;
    trainingClassSn?: number;
    personnelId?: string;
    dateAdded?: Date;
    scheduled?: string;
    confirmed?: string;
    attendance?: string;
    reasonForAbsence?: string;
    csMtsn?: number;
    attachmentGrp?: number;
    businessUnit?: string;
    reasonModified?: string;
    revision?: number;
    whoModified?: string;
    dateModified?: Date;
    testScore?: string;
    dateTested?: Date;
    dateClassTaken?: Date;
    testResults?: string;
    loginid?: string;
    firstname?: string;
    lastname?: string;
    supervisor?: string;
    dateSkillObtained?: Date;
    dateSkillExpires?: Date;
    dateExtended?: Date;
    memoText?: string;
}