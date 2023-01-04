import {BaseDTO} from "./baseDTO.model";
import {ChProductSubgroup} from "../domain/chProductSubgroup.model";

export interface ProductSubgroupUpdateResponseDTO extends BaseDTO {
    productSubgroupRecord?: (ChProductSubgroup);
}