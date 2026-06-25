import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface FindCustomElementsRequestDTO extends BaseRequestDTO{
    label?: string;
    defaultSegmentLabel?: string;
    elementType?: string;
    elementTypeList?: string[];
    businessUnit?: string;
    appliesToOperation?: string;
    appliesToNC?: string;
    appliesToRI?: string;
    appliesToIP?: string;
    appliesToCH?: string;
    appliesToCA?: string;
    appliesToAM?: string;
    appliesToDM?: string;
    appliesToGT?: string;
    appliesToSR?: string;
    appliesToAPQ?: string;
    appliesToRSK?: string;
    appliesToFME?: string;
    appliesToCM?: string;
    appliesToSN?: string;
    appliesToFleetManagement?: string;
    forEventType?: string;
    forEventBusinessUnit?: string;
    dataCaptureLevel?: string;
    isFromDataSegmentQuery?: boolean;
    machineCapable?: string;
    RStatus?: string;
    queryLbu?: boolean;
    loadOptions?: { [key: string]: string };
    exportingData?: boolean;
}