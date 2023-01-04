import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormProgramListRequestDTO extends BaseRequestDTO{
    description?: string;
    programCode?: string;
    appliesToFracas?: string;
    useContractToProgram?: string;
    contract?: string;
    useProjectToProgram?: string;
    project?: string;
    useChTypeToProgram?: string;
    chType?: string;
}