import { ChBaseDTO } from '../dto/chBaseDTO.model';
import { ChListDTO } from '../dto/chListDTO.model';
import { ChPwadmin } from '../domain/chPwadmin.model';
export interface ChListResponseDTO extends ChBaseDTO {
    chList?: ChListDTO[];
    chPwadmin?: ChPwadmin;
    totalCount?: number;
}