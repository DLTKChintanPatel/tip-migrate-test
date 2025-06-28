import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcCaCoLetterRequestDTO extends BaseRequestDTO {
    ncsn?: number;
    ncLetter?: string;
}