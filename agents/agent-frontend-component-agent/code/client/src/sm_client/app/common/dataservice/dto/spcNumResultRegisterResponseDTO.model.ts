import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SpcNumResult } from '../domain/spcNumResult.model';
import { SpcResult } from '../domain/spcResult.model';
import { SpcWecoResult } from '../domain/spcWecoResult.model';
export interface SpcNumResultRegisterResponseDTO extends BaseRequestDTO {
    numResult?: SpcNumResult;
    result?: SpcResult;
    wecoResult?: SpcWecoResult;
}