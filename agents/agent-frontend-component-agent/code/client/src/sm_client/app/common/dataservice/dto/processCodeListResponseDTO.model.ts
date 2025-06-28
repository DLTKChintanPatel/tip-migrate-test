import { BaseDTO } from "./baseDTO.model";
import { GProcessCode } from '../domain/gProcessCode.model';

export interface ProcessCodeListResponseDTO extends BaseDTO {
    processCodeList: (GProcessCode)[];
}