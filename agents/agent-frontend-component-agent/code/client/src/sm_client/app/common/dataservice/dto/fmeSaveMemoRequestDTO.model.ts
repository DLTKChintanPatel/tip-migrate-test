import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeSaveMemoRequestDTO extends BaseRequestDTO {
    memoText?: string;
    module?: string;
}