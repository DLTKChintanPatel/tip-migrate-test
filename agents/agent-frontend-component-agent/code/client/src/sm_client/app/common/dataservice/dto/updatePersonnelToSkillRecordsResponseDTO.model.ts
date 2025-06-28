import { BaseDTO } from '../dto/baseDTO.model';
import { TmClassScheduleDTO } from '../dto/tmClassScheduleDTO.model';
export interface UpdatePersonnelToSkillRecordsResponseDTO extends BaseDTO {
    failedToUpdatePersonnelIdList?: string[];
    tmClassScheduleDTO?: TmClassScheduleDTO;
}