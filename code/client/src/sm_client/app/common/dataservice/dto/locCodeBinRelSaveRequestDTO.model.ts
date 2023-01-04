import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLocationCodes } from '../domain/gLocationCodes.model';
import { GLocToBinLocRel } from '../domain/gLocToBinLocRel.model';
export interface LocCodeBinRelSaveRequestDTO extends BaseRequestDTO {
    locationCode?: GLocationCodes;
    locToBinLocRel?: GLocToBinLocRel[];
    isDeleting?: boolean;
}