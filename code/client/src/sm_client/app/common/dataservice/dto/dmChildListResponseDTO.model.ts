import { BaseDTO } from '../dto/baseDTO.model';
import { DmChildDocsResponseDTO } from '../dto/dmChildDocsResponseDTO.model';
export interface DmChildListResponseDTO extends BaseDTO {
    childDocs?: DmChildDocsResponseDTO[];
}