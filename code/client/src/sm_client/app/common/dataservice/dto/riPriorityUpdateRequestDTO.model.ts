import { RiPriority } from "../domain/riPriority.model";
import { BaseRequestDTO } from "./baseRequestDTO.model";



export interface RiPriorityUpdateRequestDTO extends BaseRequestDTO {
    riPriorityRecord?: RiPriority;
    isNew?: boolean;
    loginId?: string;
}
