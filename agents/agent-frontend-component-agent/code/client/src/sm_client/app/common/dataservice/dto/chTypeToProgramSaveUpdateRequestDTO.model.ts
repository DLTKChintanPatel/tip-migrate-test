import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToProgramCode } from '../domain/chTypeToProgramCode.model';
export interface ChTypeToProgramSaveUpdateRequestDTO extends BaseRequestDTO {
    chTypeToProgramList?: ChTypeToProgramCode[];
}