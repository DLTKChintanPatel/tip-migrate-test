
import { BaseInterface } from "./baseInterface.model";

export class GtTransUseInfoObj implements BaseInterface {
    toolNum?: string;
    gtype?: string;
    toolFamily?: string;
    stockRoom?: string;
    toolNumStatus?: string;
    outEmployee?: string;
    businessUnit?: string;
    outDate?: Date;
    toolNumDesc?: string;
    partNumber?: string;
    partRevision?: string;
    calDueDate?: Date;
    unitOfMeasure?: string;
    location?: string;
    lastCalDate?: Date;
    testStationNum?: string;
    parentIdExpr?: string | number;
    inToolType?: string;
    inStockRoom?: string;
    partDesc?: string;
}