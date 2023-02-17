import { BaseDTO } from '../dto/baseDTO.model';
import { GOperation } from '../domain/gOperation.model';
import { OpCodeSpecificSerializedGroupCreateInfoDTO } from '../dto/opCodeSpecificSerializedGroupCreateInfoDTO.model';
export interface GetOpStepsInfoListForGroupCreationResponseDTO extends BaseDTO {
    operationRecord?: GOperation;
    stepsInfoList?: OpCodeSpecificSerializedGroupCreateInfoDTO[];
}