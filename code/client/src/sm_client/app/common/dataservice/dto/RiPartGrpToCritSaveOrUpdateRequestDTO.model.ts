import {RiPgrpToComCritDTO} from "./riPgrpToComCritDTO.model";
import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface RiPartGrpToCritSaveOrUpdateRequestDTO extends BaseRequestDTO{
    partGrpToCommCritList?: RiPgrpToComCritDTO[];
    partGroup?: string;
}
