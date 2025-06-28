import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TCMWORelationsRequestDTO extends BaseRequestDTO {
    parentIdentifier?: string;
}