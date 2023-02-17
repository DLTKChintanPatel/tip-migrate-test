import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ActionItem } from '../domain/actionItem.model';
export interface ActionItemSaveUpdateRequestDTO extends BaseRequestDTO {
    actionItem?: ActionItem;
    actionItemUpdated?: boolean;
    resolutionUpdated?: boolean;
    actionItemReassigned?: boolean;
}