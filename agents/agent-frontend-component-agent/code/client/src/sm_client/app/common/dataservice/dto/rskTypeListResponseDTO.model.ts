import { BaseDTO } from "./baseDTO.model";
import { RskType } from '../domain/rskType.model'

export interface RskTypeListResponseDTO extends BaseDTO {
    rskTypeList?: (RskType)[];
}