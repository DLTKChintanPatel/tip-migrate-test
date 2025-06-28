import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface ProgramCodeListRequestDTO extends BaseRequestDTO {
    programCode?: string;
    programDesc?: string;
    appliesToFracas?: string;
    useAutogenTraceInRi?: string;
    useProgramMrbAppr?: string;
    loginId?: string;
}