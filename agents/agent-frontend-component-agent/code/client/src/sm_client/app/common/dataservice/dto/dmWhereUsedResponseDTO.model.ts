import { BaseDTO } from '../dto/baseDTO.model';
import { DmWhereUsed } from '../domain/dmWhereUsed.model';
export interface DmWhereUsedResponseDTO extends BaseDTO {
    dmWhereUsedList?: DmWhereUsed[];
}