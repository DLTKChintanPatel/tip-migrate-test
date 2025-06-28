import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface GtStockRoomRequestDTO extends BaseRequestDTO {
     stockRoom?: string;
     stockRoomDesc?: string;
     empNumScanOnly?: string;
     businessUnit?: string;
     rstatus?: string;
     isNew?: boolean;
     currentBUOnly?: boolean;
}