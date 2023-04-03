import { BaseDTO } from '../dto/baseDTO.model';
import { BusinessUnitDTO } from '../dto/businessUnitDTO.model';
import { DmDocumentResultDTO } from '../dto/dmDocumentResultDTO.model';
export interface DMViewerBUResponseDTO extends BaseDTO {
    businessUnitList?: BusinessUnitDTO[];
    resultList?: DmDocumentResultDTO[];
}