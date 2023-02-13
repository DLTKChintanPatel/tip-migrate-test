import { RequestDTO } from '../dto/requestDTO.model';
export interface RISetupVersionRequestDTO extends RequestDTO {
    businessUnit?: string;
    risetupSn?: number;
}