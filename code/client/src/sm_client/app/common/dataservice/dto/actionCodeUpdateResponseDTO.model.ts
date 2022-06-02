import { GActionCodes } from '../domain/gActionCodes.model';
import { BaseDTO } from './baseDTO.model';

export interface ActionCodeUpdateResponseDTO extends BaseDTO {
    actionCode?: GActionCodes;
}