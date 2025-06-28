import { NcBaseDTO } from '../dto/ncBaseDTO.model';
export interface NcLetterAndLineRequestDTO extends NcBaseDTO {
    ncLetter?: string;
    lineNumber?: number;
}