import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { TCMWOPatchRequestDTO } from '../dto/tCMWOPatchRequestDTO.model';
export interface TCMWOPatchRelationsRequestDTO extends BaseRequestDTO {
    tcmWoPatchList?: TCMWOPatchRequestDTO[];
}