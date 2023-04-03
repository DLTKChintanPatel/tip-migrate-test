import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtCalStdUsed } from '../domain/gtCalStdUsed.model';
export interface GtCalibStdToolSaveUpdateRequestDTO extends BaseRequestDTO {
    stdToolUsedList?: GtCalStdUsed[];
    toolNum?: string;
    gtsn?: number;
    inspType?: string;
}