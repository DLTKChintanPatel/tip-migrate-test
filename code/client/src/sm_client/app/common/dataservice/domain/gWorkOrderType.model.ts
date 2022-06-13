import {BaseInterface} from "./baseInterface.model";

export class GWorkOrderType implements BaseInterface {
    gworkOrderTypePk?: number;
    workOrderType?: string;
    businessUnit?: string;
    workOrderTypeDesc?: string;
    autoAssignSerialNumbers?: string;
    RStatus?: string;
    suppressAutoCreateTc?: string;
    updateUidOnReassign?: string;
}