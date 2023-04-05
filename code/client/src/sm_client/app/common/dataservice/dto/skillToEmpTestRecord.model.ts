import { GSkillsToEmpTest } from '../domain/gSkillsToEmpTest.model';
export interface SkillToEmpTestRecord extends GSkillsToEmpTest {
    courseDesc?: string;
    classId?: string;
}