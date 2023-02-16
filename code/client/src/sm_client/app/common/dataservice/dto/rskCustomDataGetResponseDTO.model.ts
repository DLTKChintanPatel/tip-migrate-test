import { BaseDTO } from '../dto/baseDTO.model';
import { RskCustomData } from '../domain/rskCustomData.model';
export interface RskCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: RskCustomData[];
}