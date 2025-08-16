import { TipPair } from '../../../types/tipBasicTypes';
import { BaseDTO } from '../dto/baseDTO.model';

export interface ChTypeReportListsResponseDTO extends BaseDTO {
    keylist?: TipPair<string,string[]>[];
    typelist?: TipPair<string,string>[];
    alllist?: string[];
}