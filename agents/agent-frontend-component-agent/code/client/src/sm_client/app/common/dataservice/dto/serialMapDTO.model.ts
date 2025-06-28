import { BaseDTO } from '../dto/baseDTO.model';
export interface SerialMapDTO extends BaseDTO {
    serialList?: Map<String, Boolean>;
}