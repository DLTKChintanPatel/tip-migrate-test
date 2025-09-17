import { DomainBase } from '../domain/domainBase.model';

export interface CaEnvironmentPopup extends DomainBase {
    caEnvironmentPopupPk?: number;
    casn?: number;
    caLetter?: string;
    caLetterOrd?: number;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: Date;
    firstname?: string;
    lastname?: string;
    personnelId?: string;
    deptNum?: string;
    gender?: string;
    dateOfBirth?: Date;
    workShift?: string;
    jobCode?: string;
    dateOfIncident?: Date;
    incidentLocation?: string;
    equipmentInvolved?: string;
    dateReported?: Date;
    reportedBy?: string;
    reportedByDeptNum?: string;
    reportedByPhoneNum?: string;
    reportedTo?: string;
    reportedToDeptNum?: string;
    reportedToPhoneNum?: string;
    reportedToJobCode?: string;
    
    // non db fields
    jobCodeDesc?: string;
    reportedToJobCodeDesc?: string;
}