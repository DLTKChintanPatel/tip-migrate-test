import { BaseDTO } from "./baseDTO.model";

export interface SplitterSettingsDTO extends BaseDTO {
    gUserSettingsPk?: number;
    loginId?: string;
    moduleId?: string;
    screenName?: string;
    configName?: string;
    ldata?: string;
}