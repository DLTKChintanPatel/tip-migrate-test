import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ActionCodeUpdateRequestDTO extends BaseRequestDTO {
    actionCode?: string;
    actionCodeDesc?: string;
    isReplacementAction?: string;
    RStatus?: string;
}