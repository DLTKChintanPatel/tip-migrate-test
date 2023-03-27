import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RiTransactWithInventoriesDTO } from '../dto/riTransactWithInventoriesDTO.model';
export interface UpdateAssociatedInventoriesRequestDTO extends BaseRequestDTO {
    transactList?: RiTransactWithInventoriesDTO[];
    inspectedBy?: string;
}