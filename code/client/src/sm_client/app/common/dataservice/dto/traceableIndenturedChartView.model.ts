import { IpRecMinimalInfoObj } from '../dto/ipRecMinimalInfoObj.model';
import { Nonconform } from '../domain/nonconform.model';
import { RiRecMinimalInfoObj } from '../dto/riRecMinimalInfoObj.model';
export interface TraceableIndenturedChartView {
    description?: string;
    className?: string;
    ipCount?: number;
    ipsnList?: number[];
    ipRecList?: IpRecMinimalInfoObj[];
    ncCount?: number;
    ncList?: Nonconform[];
    riCount?: number;
    risnList?: number[];
    riRecList?: RiRecMinimalInfoObj[];
    tiCount?: number;
    tiList?: number[];
    ncsn?: number;
    ncnumber?: string;
    ncStatus?: string;
    ncWhoResp?: string;
    isTraceableItem?: boolean;
    children?: TraceableIndenturedChartView[];
}
