import { BaseDTO } from '../dto/baseDTO.model';
import { ApqType } from '../domain/apqType.model';
export interface ApqTypeResponseDTO extends BaseDTO {
    apqTypeList?: ApqType[];
}