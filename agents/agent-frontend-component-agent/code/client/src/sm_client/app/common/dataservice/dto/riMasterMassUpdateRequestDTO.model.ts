import { BaseDTO } from '../dto/baseDTO.model';
import { RiMaster } from '../domain/riMaster.model';
export interface RiMasterMassUpdateRequestDTO extends BaseDTO {
    riMasterRecordList?: RiMaster[];
    massUpdateParams?: RiMaster;
}