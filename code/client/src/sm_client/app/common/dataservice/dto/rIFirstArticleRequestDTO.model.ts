import { RequestDTO } from '../dto/requestDTO.model';
import { RiFirstArticle } from '../domain/riFirstArticle.model';
import { RiFirstArticleTransact } from '../domain/riFirstArticleTransact.model';
export interface RIFirstArticleRequestDTO extends RequestDTO {
    risn?: number;
    businessUnit?: string;
    riFirstArticle?: RiFirstArticle;
    scopeMemoText?: string;
    scopeMemoChanged?: boolean;
    riFaTrans?: RiFirstArticleTransact[];
}