import { RequestDTO } from '../dto/requestDTO.model';
export interface CustomerMasterDeleteContactRequestDTO extends RequestDTO {
    gcustomerSiteContactsPk?: number;
}