
export interface MassReassCommNcCaRequestObj {
    ncsn?: number;
    businessUnit?: string;
    ncNumber?: string;
    ncWhoResp?: string;
    casn?: number;
    caNumber?: string;
    caWhoResp?: string;
    userAcceptedAllWarnings?: boolean;
    autoClose?: boolean;
    isNcWhoRespChanged?: boolean;
}