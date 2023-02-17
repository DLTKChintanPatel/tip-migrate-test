import { BaseDTO } from '../dto/baseDTO.model';
import { SnCustomElementDataDTO } from '../dto/snCustomElementDataDTO.model';
export interface DeletePieceDataRequestDTO extends BaseDTO {
    customElementsData?: SnCustomElementDataDTO[];
    batchNumber?: string;
    moduleSn?: number;
    moduleFk?: number;
    moduleRev?: number;
    elementId?: number[];
    businessUnit?: string;
    screenName?: string;
}