import { ElementSpecificDataDTO } from '../dto/elementSpecificDataDTO.model';
export interface EnableCustomDataCaptureRequestDTO {
    moduleFk?: number;
    moduleRev?: number;
    moduleName?: string;
    screenName?: string;
    enableDataCapture?: boolean;
    loginId?: string;
    businessUnit?: string;
    elementSpecData?: ElementSpecificDataDTO[];
    printLabel?: string;
    labelHeader?: string;
}