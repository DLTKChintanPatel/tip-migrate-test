import { PaginatedGridDomain } from "../../../components/tipBasicComponents/grid/paginatedGrid.domain";
import {BaseRequestDTO} from "./baseRequestDTO.model";
import { PaginatedGridQueryType } from "../../../components/tipBasicComponents/query-builder/query-builder.types";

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