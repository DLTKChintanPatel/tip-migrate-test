import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CaClsLetterRequestDTO extends BaseRequestDTO {
    casn?: number;
    caLetter?: string;
}