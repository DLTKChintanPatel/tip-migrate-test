import { BaseRequestDTO } from './baseRequestDTO.model';

export interface FactoryDispCommentlRelDeleteRequestDTO extends BaseRequestDTO {
    ncStdDspToFctPk?: number;
    factoryCode?: string;
}