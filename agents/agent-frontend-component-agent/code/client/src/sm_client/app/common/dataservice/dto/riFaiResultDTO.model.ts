import { BaseDTO } from '../dto/baseDTO.model';
import { RiFirstArticle } from '../domain/riFirstArticle.model';
export interface RiFaiResultDTO extends BaseDTO {
    riFaiList?: RiFirstArticle[];
}