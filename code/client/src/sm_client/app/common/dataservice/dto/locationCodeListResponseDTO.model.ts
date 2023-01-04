import { BaseDTO } from '../dto/baseDTO.model';
import { GLocationCodes } from '../domain/gLocationCodes.model';
export interface LocationCodeListResponseDTO extends BaseDTO {
    locCodeList?: GLocationCodes[];
}