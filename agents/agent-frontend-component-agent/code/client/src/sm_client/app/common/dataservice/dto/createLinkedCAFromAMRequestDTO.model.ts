import { CaCreateOrUpdateRequestDTO } from '../dto/caCreateOrUpdateRequestDTO.model';
import { CalineDDTO } from '../dto/calineDDTO.model';
import { AmResult } from '../domain/amResult.model';
import { CaCustomElementDataDTO } from '../dto/caCustomElementDataDTO.model';
export interface CreateLinkedCAFromAMRequestDTO {
    caRecordDataInfo?: CaCreateOrUpdateRequestDTO;
    calineList?: CalineDDTO[];
    amResultList?: AmResult[];
    customElementsData?: CaCustomElementDataDTO[];
}