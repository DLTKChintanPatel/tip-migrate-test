import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TmClassScheduleDTO } from '../dto/tmClassScheduleDTO.model';
export interface UpdatePersonnelToSkillRecordsRequestDTO extends BaseRequestDTO {
    tmClassScheduleDTO?: TmClassScheduleDTO;
    reasonModified?: string;
}