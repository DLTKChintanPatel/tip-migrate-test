import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementSaveRequestDto } from '../dto/customElementSaveRequestDto.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
export interface CustomElementsSaveInBatchRequestDTO extends BaseRequestDTO {
    requestDtos?: CustomElementSaveRequestDto[];
    groupsToUpdate?: SfeWorkOrderGroups[];
}