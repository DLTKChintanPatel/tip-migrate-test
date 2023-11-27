import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmWhereUsedDTO } from '../dto/dmWhereUsedDTO.model';
export interface DmWhereUsedRequestDTO extends BaseRequestDTO {
    dmWhereUsedDTOList?: DmWhereUsedDTO[];
}