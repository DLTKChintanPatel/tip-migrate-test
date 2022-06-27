import {BaseRequestDTO} from "./baseRequestDTO.model";

export interface FindFormDispositionCodeRequestDTO extends BaseRequestDTO {
    disCode?: string;
    disLongDesc?: string;
    mrpDisCode?: string;
    forceFailChain?: string;
    forcePopupComplete?: string;
    promptForConfigUpdate?: string;
    deviceHistoryCheck?: string;
    useForRework?: string;
    markNoNaAppr?: string;
}