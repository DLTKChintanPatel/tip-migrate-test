import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LocCodeBinRelListRequestDTO extends BaseRequestDTO {
    locationCode?: string;
    orgBu?: string;
}