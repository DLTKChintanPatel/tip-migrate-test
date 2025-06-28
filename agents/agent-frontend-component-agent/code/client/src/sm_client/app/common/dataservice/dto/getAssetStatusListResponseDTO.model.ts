import { BaseDTO } from './baseDTO.model';
import { GtStatus } from '../domain/gtStatus.model';

export interface GetAssetStatusListResponseDTO extends BaseDTO {
    statusList?: GtStatus[];
}