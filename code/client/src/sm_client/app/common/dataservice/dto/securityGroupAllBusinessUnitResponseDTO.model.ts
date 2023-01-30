import { BaseDTO } from '../dto/baseDTO.model';
import { SecurityGroupAllBusinessUnitsDTO } from '../dto/securityGroupAllBusinessUnitsDTO.model';
export interface SecurityGroupAllBusinessUnitResponseDTO extends BaseDTO {
    allBusinessUnitsData?: SecurityGroupAllBusinessUnitsDTO[];
}