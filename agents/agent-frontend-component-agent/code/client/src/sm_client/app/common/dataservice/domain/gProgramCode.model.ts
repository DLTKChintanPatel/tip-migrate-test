import {BaseInterface} from "./baseInterface.model";

export class GProgramCode implements BaseInterface{
    gprogramCodePk?: number;
    programCode?: string;
    RStatus?: string;
    programDesc?: string;
    businessUnit?: string;
    appliesToFracas?: number;
    useAutogenTraceInRi?: string;
    useProgramMrbAppr?: string;
    revisedBy?: string;
    dateRevised?: string;
}