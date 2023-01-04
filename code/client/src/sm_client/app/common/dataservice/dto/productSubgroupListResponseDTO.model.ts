import {BaseDTO} from "./baseDTO.model";
import {ChProductSubgroup} from "../domain/chProductSubgroup.model";

export interface ProductSubgroupListResponseDTO extends BaseDTO {
    productSubgroupList?: (ChProductSubgroup) [];
}