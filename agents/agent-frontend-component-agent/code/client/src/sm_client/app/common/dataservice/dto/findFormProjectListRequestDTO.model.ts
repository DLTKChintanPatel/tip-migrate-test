import { PaginatedGridDomain } from "src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain";
import {BaseRequestDTO} from "./baseRequestDTO.model";
import { PaginatedGridQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";

export interface FindFormProjectListRequestDTO extends BaseRequestDTO, PaginatedGridQueryType {
    project?: string;
    description?: string;
    contract?: string;
    priorityRating?: string;
    appliesToFracas?: string;
    contractType?: string;
    useProgramToProject?: string;
    programCode?: string;
    fromContractFindForm?: boolean;
    exportingData?: boolean
}