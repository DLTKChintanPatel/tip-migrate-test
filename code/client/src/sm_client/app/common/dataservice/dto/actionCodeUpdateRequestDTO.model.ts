import { GActionCodes } from '../domain/gActionCodes.model';
import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ActionCodeUpdateRequestDTO extends BaseRequestDTO {
    actionCode?: GActionCodes;
    isNew?: boolean;
}