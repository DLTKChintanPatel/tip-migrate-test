import { GSkillsToEmp } from '../domain/gSkillsToEmp.model';
export interface SkillRelationRecord extends GSkillsToEmp {
    skillDesc?: string;
    appliesToAm?: string;
    appliesToCa?: string;
    appliesToGt?: string;
    appliesToIp?: string;
    appliesToRi?: string;
    appliesToSn?: string;
    appliesToTm?: string;
    appliesToNc?: string;
    frequencyType?: string;
    testingReq?: string;
    classesReq?: string;
    gradeReq?: string;
    certificateReq?: string;
}