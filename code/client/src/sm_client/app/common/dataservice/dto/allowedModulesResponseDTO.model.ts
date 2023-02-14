import { BaseDTO } from '../dto/baseDTO.model';
export interface AllowedModulesResponseDTO extends BaseDTO {
    moduleList?: string[];
}