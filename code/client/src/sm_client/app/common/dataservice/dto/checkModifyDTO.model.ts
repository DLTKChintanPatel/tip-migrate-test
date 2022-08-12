import { BaseDTO } from '../dto/baseDTO.model';
export interface CheckModifyDTO extends BaseDTO {
    modifiable?: boolean;
    allowDelete?: boolean;
}