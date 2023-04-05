import { DomainBase } from '../domain/domainBase.model';
export interface GSkillsToEmpTest extends DomainBase {
    gskillsToEmpTestPk?: number;
    skillLevel?: string;
    pisn?: number;
    businessUnit?: string;
    classScheduleSn?: number;
    courseId?: string;
    dateClassTaken?: string;
    instructorId?: string;
    dateTestResultEntered?: string;
    whoEnteredTestResult?: string;
    testConsumed?: string;
    refresherCourseOnly?: string;
    testScore?: string;
    dateTested?: string;
    testResults?: string;
}