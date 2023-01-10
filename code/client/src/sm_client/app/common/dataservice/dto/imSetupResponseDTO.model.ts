import { BaseDTO } from '../dto/baseDTO.model';
import { ImSetup } from '../domain/imSetup.model';
export interface ImSetupResponseDTO extends BaseDTO {
    imSetup?: ImSetup;
}