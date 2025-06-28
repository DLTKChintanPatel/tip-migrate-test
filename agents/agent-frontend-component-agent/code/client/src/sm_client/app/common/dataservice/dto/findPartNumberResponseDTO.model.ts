import {BaseDTO} from './baseDTO.model';
import {GItemMaster} from "../domain/gItemMaster.model";

export interface FindPartNumberResponseDTO extends BaseDTO {
    gItemMasterList?: (GItemMaster) [];
	totalCount?: number;
}