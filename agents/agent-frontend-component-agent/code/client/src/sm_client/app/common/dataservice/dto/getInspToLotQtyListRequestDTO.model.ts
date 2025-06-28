import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetInspToLotQtyListRequestDTO extends BaseRequestDTO {
    inspectionLevel?: string;
}