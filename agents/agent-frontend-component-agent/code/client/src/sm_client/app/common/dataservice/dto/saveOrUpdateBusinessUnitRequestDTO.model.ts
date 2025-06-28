import { BaseDTO } from '../dto/baseDTO.model';
import { GBusinessUnit } from '../domain/gBusinessUnit.model';
import { BusinessUnitDTO } from '../dto/businessUnitDTO.model';
export interface SaveOrUpdateBusinessUnitRequestDTO extends BaseDTO {
    businessUnitObj?: GBusinessUnit;
    businessUnitResponseObj?: BusinessUnitDTO;
    isCreating?: boolean;
    isUpdating?: boolean;
    isDeleting?: boolean;
    strReportHeaderImage?: string;
    gtType?: string;
    gtTypeBusUnit?: string;
}