import {BaseRequestDTO} from "./baseRequestDTO.model";
import {ChProductSubgroup} from "../domain/chProductSubgroup.model";

export interface ProductSubgroupUpdateRequestDTO extends BaseRequestDTO {
    productSubgroupRecord?: ChProductSubgroup;
    isNew?: boolean;
    isReactivating?: boolean;
}