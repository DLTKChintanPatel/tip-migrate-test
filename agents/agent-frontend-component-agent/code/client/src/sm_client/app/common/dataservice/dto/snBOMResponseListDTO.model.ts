import { BaseDTO } from '../dto/baseDTO.model';
import { SnBOMResponse } from '../dto/snBOMResponse.model';
export interface SnBOMResponseListDTO extends BaseDTO {
    snUpperBomRecord?: SnBOMResponse;
    snLowerBomList?: SnBOMResponse[];
}