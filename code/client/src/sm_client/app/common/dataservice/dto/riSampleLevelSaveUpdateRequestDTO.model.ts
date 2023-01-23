import { BaseDTO } from '../dto/baseDTO.model';
import { RiSampLevel } from '../domain/riSampLevel.model';
import { RiMaster } from '../domain/riMaster.model';
export interface RiSampleLevelSaveUpdateRequestDTO extends BaseDTO {
    riSampleLevelList?: RiSampLevel[];
    riMaster?: RiMaster;
    isCreatingRiMaster?: boolean;
    businessUnit?: string;
}