
import { BaseInterface } from "./baseInterface.model";

export class AcGtAccess implements BaseInterface {

    acGtAccessPk?: number;
    securityGroup?: string;
    stockRoom?: string;
    gtype?: string;
    acGtsn?: number;
    businessUnit?: string;
    dateModified?: Date;
    whoModified?: string;
    gtTypeDesc?: string;
    stockRoomDesc?: string;
    gtsnGroup?: any;
}
