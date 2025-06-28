import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SpcNumResultRegisterResponseDTO } from '../dto/spcNumResultRegisterResponseDTO.model';
export interface SpcNumResultsRegisterResponseDTO extends BaseRequestDTO {
    results?: SpcNumResultRegisterResponseDTO[];
}