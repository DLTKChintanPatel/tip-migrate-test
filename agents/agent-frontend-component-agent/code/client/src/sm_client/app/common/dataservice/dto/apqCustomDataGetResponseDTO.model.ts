import { BaseDTO } from '../dto/baseDTO.model';
import { ApqCustomData } from '../domain/apqCustomData.model';
export interface ApqCustomDataGetResponseDTO extends BaseDTO {
    customElementsData?: ApqCustomData[];
}