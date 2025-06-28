import { BaseDTO } from '../dto/baseDTO.model';
import { ChSerialMaster } from '../domain/chSerialMaster.model';
export interface ChSerialMasterListResponseDTO extends BaseDTO {
    chSerialMasterList?: ChSerialMaster[];
    chSerialMasterForUnassigned?: ChSerialMaster[];
}