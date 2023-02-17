import { BaseDTO } from '../dto/baseDTO.model';
import { GCharMngmntBubbles } from '../domain/gCharMngmntBubbles.model';
export interface CharManagementBubblesDTO extends BaseDTO {
    bubblesList?: GCharMngmntBubbles[];
}