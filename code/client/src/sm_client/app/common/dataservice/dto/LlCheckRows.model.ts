import { LowerConfigurationDTO } from "./lowerConfigurationDTO.model";
import { UlLlDupCheckResponseDTO } from "./ulLlDupCheckResponseDTO.model";

export interface LlCheckRows {
    ulLlDupCheckResponseDTO ?: UlLlDupCheckResponseDTO;
    lowerConfigurationRecord ?: LowerConfigurationDTO;
}