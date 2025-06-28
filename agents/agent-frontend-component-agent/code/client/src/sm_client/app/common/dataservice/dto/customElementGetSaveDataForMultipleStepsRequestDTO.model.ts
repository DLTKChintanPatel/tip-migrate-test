import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { CustomElementGetSaveDataRequestDTO } from '../dto/customElementGetSaveDataRequestDTO.model';
export interface CustomElementGetSaveDataForMultipleStepsRequestDTO extends BaseRequestDTO {
    requestDtos?: CustomElementGetSaveDataRequestDTO[];
}