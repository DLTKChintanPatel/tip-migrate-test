import { BaseInterface } from "./baseInterface.model";

export interface BinLocationDTO extends BaseInterface {
    binLocationCode?: string;
    binLocationCodeDesc?: string;
    locationCode?: string;
}