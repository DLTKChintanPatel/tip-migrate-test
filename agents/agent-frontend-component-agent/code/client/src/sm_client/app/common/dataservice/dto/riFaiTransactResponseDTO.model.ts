import { BaseDTO } from '../dto/baseDTO.model';
import { RiFirstArticleTransact } from '../domain/riFirstArticleTransact.model';
export interface RiFaiTransactResponseDTO extends BaseDTO {
    riFAITransactList?: RiFirstArticleTransact[];
}