import { BaseDTO } from '../dto/baseDTO.model';
export interface CollapsiblePanelStateSettingsDTO extends BaseDTO {
    gUserSettingsPk?: number;
    loginId?: string;
    moduleId?: string;
    genericName?: string;
    configName?: string;
    ldata?: string;
}