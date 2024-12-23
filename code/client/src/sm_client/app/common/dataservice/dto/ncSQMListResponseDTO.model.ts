import { NcBaseDTO } from '../dto/ncBaseDTO.model';
import { NcSQMListDTO } from '../dto/ncSQMListDTO.model';
import { NcPwadmin } from '../domain/ncPwadmin.model';
export interface NcSQMListResponseDTO extends NcBaseDTO {
    ncList?: NcSQMListDTO[];
    ncPwadmin?: NcPwadmin;
	totalCount?: number;
}