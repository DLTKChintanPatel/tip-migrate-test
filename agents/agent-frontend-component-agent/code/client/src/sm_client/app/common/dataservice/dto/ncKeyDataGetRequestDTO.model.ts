import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcKeyDataGetRequestDTO extends BaseRequestDTO {
    ncsn?: number;
}