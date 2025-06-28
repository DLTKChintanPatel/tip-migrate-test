import { BaseDTO } from '../dto/baseDTO.model';
import { Nonconform } from '../domain/nonconform.model';
export interface NonconformListByWorkorderResponseDTO extends BaseDTO {
    ncList?: Nonconform[];
}