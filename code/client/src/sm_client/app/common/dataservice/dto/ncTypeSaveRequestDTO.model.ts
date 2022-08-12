import { BaseDTO } from '../dto/baseDTO.model';
import { NcTypeExtDTO } from '../dto/ncTypeExtDTO.model';
export interface NcTypeSaveRequestDTO extends BaseDTO {
    newNcType?: boolean;
    historyRecord?: boolean;
    useHistory?: boolean;
    ncType?: NcTypeExtDTO;
}