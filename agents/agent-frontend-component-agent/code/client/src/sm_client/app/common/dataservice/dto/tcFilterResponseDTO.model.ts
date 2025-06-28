import { BaseDTO } from '../dto/baseDTO.model';
import { TcFilterItemResponseDTO } from '../dto/tcFilterItemResponseDTO.model';
export interface TcFilterResponseDTO extends BaseDTO {
    itemList?: TcFilterItemResponseDTO[];
}