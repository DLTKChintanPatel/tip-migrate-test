import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GCharManagement } from '../domain/gCharManagement.model';
import { GCharMngmntBubbles } from '../domain/gCharMngmntBubbles.model';
import { GCharMngmntPartNumRel } from '../domain/gCharMngmntPartNumRel.model';
export interface CharManagementSaveRequestDTO extends BaseRequestDTO {
    charManagement?: GCharManagement;
    bubbles?: GCharMngmntBubbles[];
    newRecord?: boolean;
    moduleType?: string;
    partNumberRelList?: GCharMngmntPartNumRel[];
    savePartNumberRelList?: boolean;
    completedDrawingDeleteOrReactivate?: boolean;
}