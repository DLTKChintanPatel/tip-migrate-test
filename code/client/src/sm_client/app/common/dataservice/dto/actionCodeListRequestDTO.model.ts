import { BaseRequestDTO } from './baseRequestDTO.model';

export interface ActionCodeListRequestDTO extends BaseRequestDTO {
    actionCode?: string;
    actionCodeDesc?: string;
    isReplacementAction?: string;
    RStatus?: string;
}