import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToCause } from '../domain/chTypeToCause.model';
export interface ChTypeToCauseCodeDeleteDTO extends BaseRequestDTO {
    chTypeToCause?: ChTypeToCause;
}