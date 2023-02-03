import { BaseDTO } from '../dto/baseDTO.model';
import { AcIdsDTO } from '../dto/acIdsDTO.model';
export interface AcIdsAuditResponseDTO extends BaseDTO {
    acIdsAuditList?: AcIdsDTO[];
}