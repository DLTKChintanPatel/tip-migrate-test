import {InternalCustSerialNumRelQueryResponseObj} from "./internalCustSerialNumRelQueryResponseObj.model";

export interface InternalCustSerialNumRelQueryResultListResponseDTO{
    internalCustSnRelList?: InternalCustSerialNumRelQueryResponseObj[];
    message?: string;
    messageType?: string;
}
