import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSampleLettersDTO } from '../dto/gSampleLettersDTO.model';
export interface InspToLotQtySaveOrUpdateRequestDTO extends BaseRequestDTO {
    sampleLetter?: GSampleLettersDTO;
    inspectionLevel?: string;
    isNew?: boolean;
    useHistory?: boolean;
}