import { BaseDTO } from '../dto/baseDTO.model';
import { CalineCls } from '../domain/calineCls.model';
export interface CaClsLetterResponseDTO extends BaseDTO {
    calineCls?: CalineCls;
}