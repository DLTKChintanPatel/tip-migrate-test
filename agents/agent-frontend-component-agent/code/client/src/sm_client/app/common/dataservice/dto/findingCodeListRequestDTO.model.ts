import { GFindingCodes } from '../domain/gFindingCodes.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FindingCodeListRequestDTO extends BaseRequestDTO{
     findingCode?:  string;
     findingCodeDesc?:  string;
     isReplacementFinding?:  string;
     isDfltReplacementFinding?:  string;
     RStatus?:  string;
}