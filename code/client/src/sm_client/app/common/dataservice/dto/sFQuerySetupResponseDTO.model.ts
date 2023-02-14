import { BaseDTO } from '../dto/baseDTO.model';
import { QuerySetupDTO } from '../dto/querySetupDTO.model';
export interface SFQuerySetupResponseDTO extends BaseDTO {
    woSetup?: QuerySetupDTO;
    tiSetup?: QuerySetupDTO;
}