import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ChTypeToCause } from '../domain/chTypeToCause.model';
export interface ChTypeToCauseCodeSaveRequestDTO extends BaseRequestDTO {
    chTypeToCauseList?: ChTypeToCause[];
}