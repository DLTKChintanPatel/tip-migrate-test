import {BaseInterface} from "./baseInterface.model";

export class SrVendorType implements BaseInterface {
    srVendorTypePk?: number;
    vendorType?: string;
    vendorTypeDesc?: string;
    businessUnit?: string;
    rstatus?: string;
    revisedBy?: string;
    dateRevised?: Date;
}