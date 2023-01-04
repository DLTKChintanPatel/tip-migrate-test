import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface LocationCodeListRequestDTO extends BaseRequestDTO {
    locateCode?: string;
    rStatus?: string;
    locateCodeDesc?: string;
    primaryLocationContact?: string;
    secondaryLocationContact?: string;
    alternateLocationContact?: string;
    useLocToBinLocRel?: string;
    appliesToAm?: string;
    appliesToCa?: string;
    appliesToCh?: string;
    appliesToDm?: string;
    appliesToGt?: string;
    appliesToTcm?: string;
    appliesToIp?: string;
    appliesToNc?: string;
    appliesToRi?: string;
    appliesToSn?: string;
    appliesToTm?: string;
}