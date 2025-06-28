import { DomainBase } from '../domain/domainBase.model';
export interface TmPwadmin extends DomainBase {
    tmPwadminPk?: number;
    securityGroup?: string;
    modSpecificHlp?: string;
    modSpecificMotd?: string;
    businessUnit?: string;
    personnelAccess?: number;
    editInstructorInfo?: string;
    removePersonnelFromSchedule?: string;
    editScaFields?: string;
    editReasonForAbsence?: string;
    alwSkillValidationOverride?: string;
}