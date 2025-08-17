import { SUPPLIER_PERFORMANCE_ACTIVITY_TYPE } from '../../../components/common/enums-angular';

export interface SpRIRate {
    weightPieces?: number;
    weightLots?: number;
    result?: number;
    activity?: SUPPLIER_PERFORMANCE_ACTIVITY_TYPE.NONE;
}