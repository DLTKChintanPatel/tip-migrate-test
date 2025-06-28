import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DxDataGridCustomSourceSortDTO } from '../dto/dxDataGridCustomSourceSortDTO.model';
import { FilterOptionsDTO } from '../dto/filterOptionsDTO.model';
export interface GetAgentMaintenanceGridDataRequestDTO extends BaseRequestDTO {
    agentType?: string;
    hostMrpType?: string;
    filteredStatuses?: string[];
    boundType?: string;
    skipRows?: number;
    takeRows?: number;
    requireTotalCount?: boolean;
    parentTable?: string;
    sortOptions?: DxDataGridCustomSourceSortDTO[];
    filterOptions?: FilterOptionsDTO[];
}