import { BaseDTO } from '../dto/baseDTO.model';
import { RiRecord } from '../domain/riRecord.model';
import { RiTransact } from '../domain/riTransact.model';
import { RiFirstArticle } from '../domain/riFirstArticle.model';
import { RiFirstArticleTransact } from '../domain/riFirstArticleTransact.model';
export interface RiResultSaveResponseDTO extends BaseDTO {
    riRecord?: RiRecord;
    transactList?: RiTransact[];
    riFirstArticle?: RiFirstArticle;
    faTransactList?: RiFirstArticleTransact[];
}