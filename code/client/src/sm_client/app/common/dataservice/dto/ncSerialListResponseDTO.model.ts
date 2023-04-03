import { BaseDTO } from '../dto/baseDTO.model';
import { NcSerialList } from '../domain/ncSerialList.model';
export interface NcSerialListResponseDTO extends BaseDTO {
    serialList?: NcSerialList[];
}