import { BaseDTO } from '../dto/baseDTO.model';
import { ImSetup } from '../domain/imSetup.model';
export interface ImSetupListResponseDTO extends BaseDTO {
    imSetupList?: ImSetup[];
}