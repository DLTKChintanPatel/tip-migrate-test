import { BaseDTO } from '../dto/baseDTO.model';
import { ActionItem } from '../domain/actionItem.model';
export interface ActionItemHistoryResponseDTO extends BaseDTO {
    actionItemHistory?: ActionItem[];
}