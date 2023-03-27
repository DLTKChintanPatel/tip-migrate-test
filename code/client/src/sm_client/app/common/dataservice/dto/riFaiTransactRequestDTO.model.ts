import { BaseDTO } from '../dto/baseDTO.model';
export interface RiFaiTransactRequestDTO extends BaseDTO {
    riFirstArticleId?: number;
    revision?: number;
    businessUnit?: string;
}