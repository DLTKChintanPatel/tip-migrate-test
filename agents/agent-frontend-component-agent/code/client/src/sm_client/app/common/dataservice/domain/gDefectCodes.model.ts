import { BaseInterface } from "./baseInterface.model";

export interface GDefectCodes extends BaseInterface {
    gdefectCodesPk?: number;
    defectCode?: string;
    defLongDesc?: string;
    RStatus?: string;
    excludeFromDpm?: string;
    businessUnit?: string;
    appliesToFracas?: string;
    appliesToNc?: string;
    appliesToSn?: string;
    forceFailChain?: string;
    componentDefect?: string;
    assembly?: string;
    operErrorDefect?: string;
    forceNcCreation?: string;
    appliesToSpr?: string;
    useForExcessiveRework?: string;
    useForExcessiveDelidding?: string;
    appliesToIp?: string;
    forceCompDetails?: string;
    appliesToCh?: string;
    revisedBy?: string;
    dateRevised?: Date;
    appliesToMtbfReporting?: string;
}
