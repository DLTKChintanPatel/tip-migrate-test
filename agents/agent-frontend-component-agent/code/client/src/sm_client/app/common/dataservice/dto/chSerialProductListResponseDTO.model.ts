import { BaseDTO } from '../dto/baseDTO.model';
import { ChSerialProductDTO } from '../dto/chSerialProductDTO.model';
import { ChSerialMaster } from '../domain/chSerialMaster.model';
export interface ChSerialProductListResponseDTO extends BaseDTO {
    chSerialProductList?: ChSerialProductDTO[];
    chSerialMasterList?: ChSerialMaster[];
}