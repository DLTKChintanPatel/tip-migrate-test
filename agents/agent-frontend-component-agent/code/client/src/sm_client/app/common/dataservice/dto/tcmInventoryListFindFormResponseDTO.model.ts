import {BaseDTO} from "./baseDTO.model";
import {TCMInventoryListFindFormRecordDTO} from "./tcmInventoryListFindFormRecordDTO.model";

export interface TCMInventoryListFindFormResponseDTO extends BaseDTO {
    inventoryList?: TCMInventoryListFindFormRecordDTO[];
}