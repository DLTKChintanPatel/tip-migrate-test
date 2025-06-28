import { BaseDTO } from '../dto/baseDTO.model';
import { AcSecurityGroupDTO } from '../dto/acSecurityGroupDTO.model';
export interface SecurityGroupSaveResponseDTO extends BaseDTO {
    acSecurityGroup?: AcSecurityGroupDTO;
}