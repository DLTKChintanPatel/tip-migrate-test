import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GAqlSampleDTO } from '../dto/gAqlSampleDTO.model';
export interface SampleMethodToSampleSizeSaveOrUpdateRequestDTO extends BaseRequestDTO {
    aqlSample?: GAqlSampleDTO;
    planCode?: string;
    isNew?: boolean;
    useHistory?: boolean;
}