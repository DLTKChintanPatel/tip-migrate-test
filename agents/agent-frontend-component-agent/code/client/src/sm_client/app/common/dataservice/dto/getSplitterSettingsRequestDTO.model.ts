import { BaseDTO } from '../dto/baseDTO.model';
export interface GetSplitterSettingsRequestDTO extends BaseDTO {
    loginId?: string;
    moduleId?: string;
    screenName?: string;
    configName?: string;
    businessUnit?: string;
}