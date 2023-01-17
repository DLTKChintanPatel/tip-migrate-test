import { BaseDTO } from '../dto/baseDTO.model';
import { RiSetup } from '../domain/riSetup.model';
import { RiSetupHistDTO } from '../dto/riSetupHistDTO.model';
import { GSampleLevels } from '../domain/gSampleLevels.model';
import { GSamplePlans } from '../domain/gSamplePlans.model';
import { GOperationStatus } from '../domain/gOperationStatus.model';
import { GAutoLevel } from '../domain/gAutoLevel.model';
export interface RiSetupResponseDTO extends BaseDTO {
    riSetup?: RiSetup;
    historyList?: RiSetupHistDTO[];
    inspectionLevelList?: GSampleLevels[];
    methodList?: GSamplePlans[];
    operationStati?: GOperationStatus[];
    autoInspectionList?: GAutoLevel[];
}