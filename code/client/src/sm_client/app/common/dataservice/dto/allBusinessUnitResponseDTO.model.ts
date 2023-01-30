import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdsBum } from '../domain/acIdsBum.model';
export interface AllBusinessUnitResponseDTO extends BaseDTO {
    businessUnitList?: AcIdsBum[];
}