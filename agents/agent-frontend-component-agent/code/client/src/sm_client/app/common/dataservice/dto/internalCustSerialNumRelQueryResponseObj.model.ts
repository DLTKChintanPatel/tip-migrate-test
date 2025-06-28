import {GSerialAssign} from "../domain/gSerialAssign.model";

export interface InternalCustSerialNumRelQueryResponseObj extends GSerialAssign {
    modelNumber?: string;
    proprietary?:string;
    operatorName?: string;
    message?: string;
    messageType?: string;
}
