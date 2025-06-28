import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetSampleMethodToSampleSizeListRequestDTO extends BaseRequestDTO {
    planCode?: string;
}