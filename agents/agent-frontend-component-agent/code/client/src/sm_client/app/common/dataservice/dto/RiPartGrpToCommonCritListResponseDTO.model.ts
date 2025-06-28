import {RiPgrpToComCritDTO} from "./riPgrpToComCritDTO.model";
import {BaseDTO} from "./baseDTO.model";

export interface RiPartGrpToCommonCritListResponseDTO extends  BaseDTO{
    partGrpToCommCritList ?: RiPgrpToComCritDTO[];
}
