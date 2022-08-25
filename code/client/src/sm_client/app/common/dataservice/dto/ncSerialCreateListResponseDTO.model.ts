import { BaseDTO } from '../dto/baseDTO.model';
import { NcSerialCreateDTO } from '../dto/ncSerialCreateDTO.model';
import { NcSerialMaster } from '../domain/ncSerialMaster.model';
export interface NcSerialCreateListResponseDTO extends BaseDTO {
    ncSerialCreateList?: NcSerialCreateDTO[];
    ncSerialMasterList?: NcSerialMaster[];
}