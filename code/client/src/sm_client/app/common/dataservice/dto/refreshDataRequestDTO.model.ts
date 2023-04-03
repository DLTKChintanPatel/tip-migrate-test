import { RequestDTO } from '../dto/requestDTO.model';
export interface RefreshDataRequestDTO extends RequestDTO {
    loginid?: string;
    itemId?: number;
}