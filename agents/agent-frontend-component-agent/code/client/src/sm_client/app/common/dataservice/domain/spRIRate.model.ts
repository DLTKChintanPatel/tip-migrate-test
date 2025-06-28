import { SUPPLIER_PERFORMANCE_ACTIVITY_TYPE } from "src/sm_client/app/components/common/enums-angular";

export interface SpRIRate {
    weightPieces?: number;
    weightLots?: number;
    result?: number;
    activity?: SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE;
}