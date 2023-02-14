import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { AcModuleAccess } from '../domain/acModuleAccess.model';
export interface SaveModuleAccessRequestDTO extends BaseRequestDTO {
    securityGroup?: string;
    businessUnit?: string;
    moduleType?: string;
    acModuleAccessList?: AcModuleAccess[];
}