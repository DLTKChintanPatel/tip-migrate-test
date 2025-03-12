import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormProjectListRequestDTO extends BaseRequestDTO {
    project?: string;
    description?: string;
    contract?: string;
    priorityRating?: string;
    appliesToFracas?: string;
    contractType?: string;
    useProgramToProject?: string;
    programCode?: string;
    fromContractFindForm?: boolean;
}