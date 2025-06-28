import { BaseInterface } from "../domain/baseInterface.model";



export interface FindFormInspectionSkillLevelRequestDTO  {
     skillLevel?: string;
     skillDesc?: string;
     trainingTypeCode?: string;
     trainingType?: string;
     skillClass?: string;
     businessUnit?: string;
     appliseToIp?: string;
}