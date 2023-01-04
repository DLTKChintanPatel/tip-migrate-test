import { BaseDTO } from "./baseDTO.model";
import { BinLocationDTO } from '../domain/binLocationDTO.model';

export interface FindFormBinLocationResponseDTO extends BaseDTO {
    list?: (BinLocationDTO)[];
}