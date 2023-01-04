import { BaseDTO } from '../dto/baseDTO.model';
import { RskVoidDTO } from '../dto/rskVoidDTO.model';
export interface RskVoidDataResponseDTO extends BaseDTO {
    list?: RskVoidDTO[];
}