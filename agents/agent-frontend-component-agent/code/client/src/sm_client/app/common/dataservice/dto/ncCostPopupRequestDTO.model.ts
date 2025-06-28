import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcCostPopupRequestDTO extends BaseRequestDTO {
    businessUnit?: string;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
}