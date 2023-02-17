import { BaseDTO } from '../dto/baseDTO.model';
import { RskType } from '../domain/rskType.model';
export interface RskTypeResponseDTO extends BaseDTO {
    rskTypeList?: RskType[];
}