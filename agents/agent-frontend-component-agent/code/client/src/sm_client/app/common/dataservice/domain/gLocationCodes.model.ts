import {BaseInterface} from "./baseInterface.model";

export class GLocationCodes implements BaseInterface {
    glocationCodesPk?: number;
    locateCode?: string;
    RStatus?: string;
    locateCodeDesc?: string;
    businessUnit?: string;
    appliesToAm?: string;
    appliesToCa?: string;
    appliesToCh?: string;
    appliesToGt?: string;
    appliesToIp?: string;
    appliesToNc?: string;
    appliesToRi?: string;
    appliesToTm?: string;
    appliesToDm?: string;
    appliesToSn?: string;
    appliesToIm?: string;
    fromHost?: string;
    hostMrpType?: string;
    hostOrganization?: string;
    hostLastImportDate?: Date;
    primaryLocationContact?: string;
    secondaryLocationContact?: string;
    alternateLocationContact?: string;
    useLocToBinLocRel?: string;
    revisedBy?: string;
    dateRevised?: Date;
}