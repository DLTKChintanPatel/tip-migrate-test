import { BaseDTO } from '../dto/baseDTO.model';
import { ApqType } from '../domain/apqType.model';
export interface ApqTypeSaveOrUpdateResponseDTO extends BaseDTO {
    apqType?: ApqType;
}