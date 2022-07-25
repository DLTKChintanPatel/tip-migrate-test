import { BaseDTO } from '../dto/baseDTO.model';
import { NcGeneralProjectDataDTO } from '../dto/ncGeneralProjectDataDTO.model';
export interface ProjectListResponseDTO extends BaseDTO {
    projectList?: NcGeneralProjectDataDTO[];
}