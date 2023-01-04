import { BaseDTO } from "../dto/baseDTO.model";


export interface GtStockRoomResponseDTO  extends BaseDTO {
     stockRoom?: string;
     stockRoomDesc?: string;
     empNumScanOnly?: string;
     businessUnit?: string;
     rstatus?: string;
     revisedBy?: string;
     dateRevised?: Date;
}