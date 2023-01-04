import { BaseDTO } from "./baseDTO.model";
import { GtMaster } from "../domain/gtMaster.model";
import { GtTransUseInfoObj } from "../domain/gtTransUseInfoObj.model";

export interface FindFormAssetNumberResponseDTO extends BaseDTO {
    gtMasterList?: GtMaster [];
    transactionList?: GtTransUseInfoObj [];
}