import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToProgramCode } from '../domain/chTypeToProgramCode.model';
export interface ChTypeToProgramDeleteRequestDTO extends BaseRequestDTO {
    chTypeToProgram?: ChTypeToProgramCode;
}