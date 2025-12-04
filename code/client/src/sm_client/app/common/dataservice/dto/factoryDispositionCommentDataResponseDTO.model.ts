import { BaseDTO } from "./baseDTO.model";
import { FactoryDisposionCommentRelDTO } from './factoryDisposionCommentRelDTO.model';

export interface FactoryDispositionCommentDataResponseDTO extends BaseDTO {
    factoryDispositionData?: FactoryDisposionCommentRelDTO[];
}