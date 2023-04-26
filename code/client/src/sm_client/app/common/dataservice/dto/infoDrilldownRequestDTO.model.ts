import { INFO_DRILLDOWN_TYPE } from "../../../components/common/enums-angular";
import {Enums} from "../../../components/common/enums-angular";

export interface InfoDrilldownRequestDTO {
    drilldownValue?: string;
    //added for supplier site code relation
    drilldownValue2?: string;
    drilldownSn?: number;
    businessUnit?: string;
    drilldownType?: InfoDrillDownType;
}

export type InfoDrillDownType = Enums["INFO_DRILLDOWN_TYPE"] | INFO_DRILLDOWN_TYPE