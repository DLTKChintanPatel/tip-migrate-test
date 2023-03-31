import { BaseDTO } from '../dto/baseDTO.model';
export interface SupervisedLoginIdResponseDTO extends BaseDTO {
    supervisedLoginIdList?: string[];
}