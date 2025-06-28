import { UserLoginResponseDTO } from '../dto/userLoginResponseDTO.model';
import { LowerConfigurationDTO } from '../dto/lowerConfigurationDTO.model';
export interface ValidateLowerLevelRequestDTO extends UserLoginResponseDTO {
    lowerConfigurationList?: LowerConfigurationDTO[];
}