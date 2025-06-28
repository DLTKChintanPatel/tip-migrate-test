import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { PartGroupDTO } from '../dto/partGroupDTO.model';
export interface PartGroupUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    partGroupRecord?: PartGroupDTO;
    reactivating?: boolean;
}