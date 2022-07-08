import { RiRecord } from "../domain/riRecord.model";
import { BaseDTO } from "./baseDTO.model";
import { RiPriorityWithNamesDTO } from "./riPriorityWithNamesDTO.model";


export interface RiPriorityUpdateResponseDTO extends BaseDTO {
     riPriorityRecord?: RiPriorityWithNamesDTO;
      priorityChangeList?: RiRecord;

}