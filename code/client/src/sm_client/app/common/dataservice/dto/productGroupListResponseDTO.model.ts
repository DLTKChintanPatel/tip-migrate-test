import { BaseDTO } from './baseDTO.model'
import {ChProductGroup} from '../domain/chProductGroup';


export interface ProductGroupListResponseDTO extends BaseDTO {
    productGroupList?: (ChProductGroup) [];
   
}