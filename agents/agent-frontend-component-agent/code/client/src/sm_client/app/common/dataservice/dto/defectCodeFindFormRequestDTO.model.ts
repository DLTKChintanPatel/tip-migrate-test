

import { BaseRequestDTO } from "./baseRequestDTO.model";

export interface DefectCodeFindFormRequestDTO extends BaseRequestDTO {
    defectCode?: string;
    defLongDesc?: string;
    businessUnit?: string;
    appliesToFracas?: string;
    excludeFromDpm?: string;
    forceFailChain?: string;
    forceNcCreation?: string;
    useForExcessiveDelidding?: string;
    useForExcessiveRework?: string;
    forceCompDetails?: string;
    assembly?: string;
    componentDefect?: string;
    operErrorDefect?: string;
    appliesToCh?: string;
    appliesToSn?: string;
    appliesToIp?: string;
    appliesToSpr?: string;
    appliesToNc?: string;
    appliesToMtbfReporting?: string;
    fromMDDefectCodeScreen?: boolean;
}