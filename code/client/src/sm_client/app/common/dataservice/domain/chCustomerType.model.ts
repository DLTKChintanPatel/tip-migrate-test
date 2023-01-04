import { BaseInterface } from "./baseInterface.model";

export interface ChCustomerType extends BaseInterface {
    chCustomerTypePk?: number;
    customerType?: string;
    customerTypeDesc?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}