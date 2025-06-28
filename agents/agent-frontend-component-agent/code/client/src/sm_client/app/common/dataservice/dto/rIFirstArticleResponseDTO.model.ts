import { BaseDTO } from '../dto/baseDTO.model';
import { RiFirstArticle } from '../domain/riFirstArticle.model';
import { RiFirstArticleTransact } from '../domain/riFirstArticleTransact.model';
export interface RIFirstArticleResponseDTO extends BaseDTO {
    riFirstArticle?: RiFirstArticle;
    riFaTrans?: RiFirstArticleTransact[];
}