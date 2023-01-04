import { GFindingCodes } from '../domain/gFindingCodes.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindingCodeUpdateRequestDTO extends BaseRequestDTO{
     findingCode?: GFindingCodes;
     isNew?: boolean;
}