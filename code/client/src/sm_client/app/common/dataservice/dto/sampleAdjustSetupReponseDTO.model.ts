import {BaseDTO} from "./baseDTO.model";
import {GSamplePlans} from "../domain/GSamplePlans.model";
import {GSampleLevels} from "../domain/GSampleLevels.model";
import {GAqlSample} from "../domain/GAqlSample.model";


export interface SampleAdjustSetupReponseDTO extends BaseDTO {
    samplePlans?: GSamplePlans[];
    sampleLevels?: GSampleLevels[];
    aqlSample?: GAqlSample[];
}
