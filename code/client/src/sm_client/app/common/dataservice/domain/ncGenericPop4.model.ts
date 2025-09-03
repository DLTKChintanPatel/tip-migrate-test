import { DomainBase } from '../domain/domainBase.model';

export interface NcGenericPop4 extends DomainBase {
    ncGenericPop4Pk?: number;
    ncsn?: number;
    ncLetter?: string;
    wrntyDscrpncy?: string;
    drNumber?: string;
    serviceLifeDays?: number;
    jpoPoc?: string;
    pkupContactName?: string;
    pkupPhone?: string;
    pkupAddress1?: string;
    pkupAddress2?: string;
    pkupAddress3?: string;
    pkupCity?: string;
    pkupState?: string;
    pkupCountry?: string;
    pkupPostalcode?: string;
    shipContactName?: string;
    shipPhone?: string;
    shipAddress1?: string;
    shipAddress2?: string;
    shipAddress3?: string;
    shipCity?: string;
    shipState?: string;
    shipCountry?: string;
    shipPostalcode?: string;
    ncLetterOrd?: number;
    businessUnit?: string;
}