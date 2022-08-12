import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcClsLetterRequestDTO extends BaseRequestDTO {
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
}