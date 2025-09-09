import { DomainBase } from '../domain/domainBase.model';

export interface CaEnvironmentWitness extends DomainBase {
    caEnvironmentWitnessPk?: number;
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
    phoneNum?: string;
    jobCode?: string;
    
    // non db fields
    jobCodeDesc?: string;
}