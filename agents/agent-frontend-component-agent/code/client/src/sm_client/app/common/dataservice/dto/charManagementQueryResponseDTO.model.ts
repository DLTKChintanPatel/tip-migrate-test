import { BaseDTO } from '../dto/baseDTO.model';
import { GCharMangMentQueryDTO } from '../dto/gCharMangMentQueryDTO.model';
export interface CharManagementQueryResponseDTO extends BaseDTO {
    charManagementList?: GCharMangMentQueryDTO[];
}