import {GActionCodes} from '../domain/gActionCodes.model';
import {BaseDTO} from './baseDTO.model';

export interface ActionCodeListResponseDTO extends BaseDTO {
    actionCodeList?: (GActionCodes) [];
}