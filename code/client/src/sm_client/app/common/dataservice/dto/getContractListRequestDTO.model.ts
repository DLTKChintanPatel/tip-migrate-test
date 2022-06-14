import { GProject } from '../domain/gProject.model';
import { BaseDTO } from './baseDTO.model';


export interface GetContractListRequestDTO extends BaseDTO {
   contractList?: (GProject) [];
}