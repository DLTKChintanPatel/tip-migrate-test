import { CharManagementSaveRequestDTO } from '../dto/charManagementSaveRequestDTO.model';
import { IpCriteria } from '../domain/ipCriteria.model';
import { RiCriteria } from '../domain/riCriteria.model';
export interface CharManagementCompleteResponseDTO extends CharManagementSaveRequestDTO {
    riCriteriaList?: RiCriteria[];
    ipCriteriaList?: IpCriteria[];
    failedBubbleNo?: number;
}