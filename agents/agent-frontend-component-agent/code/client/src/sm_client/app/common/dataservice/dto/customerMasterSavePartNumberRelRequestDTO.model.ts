import { RequestDTO } from '../dto/requestDTO.model';
import { CustomerPartNumberRelDTO } from '../dto/customerPartNumberRelDTO.model';
export interface CustomerMasterSavePartNumberRelRequestDTO extends RequestDTO {
    partNumberRel?: CustomerPartNumberRelDTO;
}