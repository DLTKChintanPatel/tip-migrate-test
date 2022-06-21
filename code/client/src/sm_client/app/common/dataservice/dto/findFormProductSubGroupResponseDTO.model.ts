import {BaseDTO} from "./baseDTO.model";
import {ChProductSubgroup} from "../domain/chProductSubgroup.model";

export interface FindFormProductSubGroupResponseDTO extends BaseDTO {
    productSubGroup?: (ChProductSubgroup) [];
}