import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SfeGroupCreateDTO } from '../dto/sfeGroupCreateDTO.model';
export interface SfeWorkOrderGroupsCreateRequestDTO extends BaseRequestDTO {
    groupNumber?: string;
    groupCreateInfoList?: SfeGroupCreateDTO[];
}