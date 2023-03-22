import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnSetupDTO } from '../dto/snSetupDTO.model';
export interface UpdateSnSetupRequestDTO extends BaseRequestDTO {
    snSetupRecord?: SnSetupDTO;
    uiConfigChanges?: string;
}