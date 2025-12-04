import {BaseDTO} from "./baseDTO.model";
import {GSamplePlans} from "../domain/gSamplePlans.model";
import {GSampleLevels} from "../domain/gSampleLevels.model";
import {GAqlSample} from "../domain/gAqlSample.model";

export interface SampleAdjustSetupReponseDTO extends BaseDTO {
    samplePlans?: GSamplePlans[];
    sampleLevels?: GSampleLevels[];
    aqlSample?: GAqlSample[];
}
