import { BaseDTO } from './baseDTO.model';

export interface MemoRequestDTO extends BaseDTO {
    moduleType?: string;
    rStatus?: string;
    businessUnit?: string;
    mtsn?: number;
    useHistory?: string;
}