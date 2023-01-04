import { BaseDTO } from '../dto/baseDTO.model';
import { CmVoidDTO } from '../dto/cmVoidDTO.model';
export interface CmVoidListResponseDTO extends BaseDTO {
    cmList?: CmVoidDTO[];
}