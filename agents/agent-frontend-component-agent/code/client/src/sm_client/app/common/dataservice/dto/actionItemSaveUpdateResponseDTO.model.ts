import { BaseDTO } from '../dto/baseDTO.model';
import { ActionItem } from '../domain/actionItem.model';
export interface ActionItemSaveUpdateResponseDTO extends BaseDTO {
    actionItem?: ActionItem;
}