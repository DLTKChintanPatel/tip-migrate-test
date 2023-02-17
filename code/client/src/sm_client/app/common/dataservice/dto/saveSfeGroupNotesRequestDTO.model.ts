import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
export interface SaveSfeGroupNotesRequestDTO extends BaseRequestDTO {
    groupList?: SfeWorkOrderGroups[];
    groupNoteText?: string;
}