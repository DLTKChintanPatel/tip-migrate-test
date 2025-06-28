import { BaseDTO } from "./baseDTO.model";
import { FactoryDisposionCommentRelDTO } from './FactoryDisposionCommentRelDTO.model';

export interface FactoryDispositionCommentDataResponseDTO extends BaseDTO {
    factoryDispositionData?: FactoryDisposionCommentRelDTO[];
}