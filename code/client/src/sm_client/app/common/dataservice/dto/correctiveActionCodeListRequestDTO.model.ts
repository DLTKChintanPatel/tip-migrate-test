import { BaseRequestDTO } from './baseRequestDTO.model';

export interface CorrectiveActionCodeListRequestDTO extends BaseRequestDTO{
    correctCode?: string;
    correctLongDesc?: string;
    ncTrace?: string;
    caTrace?: string;
    chTrace?: string;
    appliesToFracas?: string;
    appliesToSpr?: string;
}