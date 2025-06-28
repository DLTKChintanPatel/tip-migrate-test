import {SUPPLIER_PERFORMANCE_ACTIVITY_TYPE} from "../../../components/common/enums-angular";
import {BaseInterface} from "./baseInterface.model";

export interface SpNcRate extends BaseInterface{
    totalPieces?: number;
    totalLots?: number;
    ncPcsEval?: number;
    ncLotsEval?: number;
    wtPcs?: number;
    wtlots?: number;
    trueRating?: number;
    finalRating?: number;
    activity?: SUPPLIER_PERFORMANCE_ACTIVITY_TYPE | "NC";
}