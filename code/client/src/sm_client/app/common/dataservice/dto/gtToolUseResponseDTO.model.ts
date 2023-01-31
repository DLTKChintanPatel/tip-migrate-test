import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtMaster } from '../domain/gtMaster.model';
import { GtToolUse } from '../domain/gtToolUse.model';

export interface GtToolUseResponsetDTO extends BaseRequestDTO {
    gtToolUse: GtToolUse;
    gtMaster: GtMaster;
}