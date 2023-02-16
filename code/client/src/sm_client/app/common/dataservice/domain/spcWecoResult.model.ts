import { DomainBase } from '../domain/domainBase.model';
export interface SpcWecoResult extends DomainBase {
    spcWecoResultPk?: number;
    sessionSn?: number;
    critSn?: number;
    businessUnit?: string;
    xbar1OutsideZoneA?: string;
    xbar2Of3SuccInZoneA?: string;
    xbar4Of5SuccInZoneB?: string;
    xbar8SuccInZoneC?: string;
    xbar9SuccInZoneC?: string;
    xbar6ConsTrend?: string;
    xbar14ConsAlt?: string;
    xbar8ConsNotInZoneC?: string;
    xbar15ConsInZoneC?: string;
    range1OutsideZoneA?: string;
    range2Of3SuccInZoneA?: string;
    range4Of5SuccInZoneB?: string;
    range8SuccInZoneC?: string;
    range9SuccInZoneC?: string;
    range6ConsTrend?: string;
    range14ConsAlt?: string;
    range8ConsNotInZoneC?: string;
    range15ConsInZoneC?: string;
    resultId?: number;
}