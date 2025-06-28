import { BaseDTO } from '../dto/baseDTO.model';
import { ChStandardLetter } from '../domain/chStandardLetter.model';
export interface GetChLetterTypeListResponseDTO extends BaseDTO {
    chLetterTypeList?: ChStandardLetter[];
}