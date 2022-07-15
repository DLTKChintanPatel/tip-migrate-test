import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmListEscalationRequestDTO extends BaseRequestDTO {
    cmNumber?: string;
    nextEscDate?: string;
    selectedCMStatus?: string[];
    selectedCMType?: string[];
}