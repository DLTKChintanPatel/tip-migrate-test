import { BaseDTO } from './baseDTO.model'
import {ChProductGroup} from '../domain/chProductGroup.model';


export interface ProductGroupListResponseDTO extends BaseDTO {
    productGroupList?: (ChProductGroup) [];
   
}