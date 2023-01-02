import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface NcTaskPlanTaskCodeTemplatelDeleteRequestDTO extends BaseRequestDTO {
    ncTaskPlanTemplateLowPk?: number;
    templateUlsn?: number;
}