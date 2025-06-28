import { BaseRequestDTO } from './baseRequestDTO.model';
import { ExportBuSettingsRequestDTO } from './exportBuSettingsRequestDTO.model';
export interface ReadableBuSettingsRequestDTO extends BaseRequestDTO {
    exportReqDTO?: ExportBuSettingsRequestDTO;
    module?: string;
    type?: string;
    selectedExportOption?: string;
}