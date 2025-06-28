import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskTypeDeleteRequestDTO extends BaseRequestDTO {
    type?: string;
    typeRev?: number;
    override?: boolean;
}