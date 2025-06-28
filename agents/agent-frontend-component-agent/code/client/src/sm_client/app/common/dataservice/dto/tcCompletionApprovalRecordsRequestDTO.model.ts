import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GetUpperLevelTcRequestDTO } from '../dto/getUpperLevelTcRequestDTO.model';
export interface TcCompletionApprovalRecordsRequestDTO extends BaseRequestDTO {
    upperLevelTcRequestDtoList?: GetUpperLevelTcRequestDTO[];
}