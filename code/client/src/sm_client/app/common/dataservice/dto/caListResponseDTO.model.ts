import { BaseDTO } from '../dto/baseDTO.model';
import { CAListResultDTO } from '../dto/cAListResultDTO.model';
import { CaPwadmin } from '../domain/caPwadmin.model';

export interface CaListResponseDTO extends BaseDTO {
    correctiveActionResponseDTO?: CAListResultDTO[];
    caPwadmin?: CaPwadmin;
}