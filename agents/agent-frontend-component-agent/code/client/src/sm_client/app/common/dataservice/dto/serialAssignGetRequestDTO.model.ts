import { RequestDTO } from '../dto/requestDTO.model';
export interface SerialAssignGetRequestDTO extends RequestDTO {
    serialnum?: string;
    partNumber?: string;
    businessUnit?: string;
}