import { TipBooleanType } from "../../types/tipBasicTypes";

export enum WORK_ORDER_FIND_FORM_CONTEXT {
    TRACEABILITY_MULTIPLE_WORK_ORDER = "TRACEABILITY_MULTIPLE_WORK_ORDER"
}; 

export enum machineRetrievalMethods {
    'Static'=     'S',
    'Polling'=     'P',
    'Auto-Accept'= 'A',
    'Formula'=     'F',
    'Entry'=       'E'
}

export const softwareTypes: {ID: string, Name: string, SOFTREQ: TipBooleanType}[] = [
    { "ID": 'N', "Name": "N/A", "SOFTREQ": 'F' },
    { "ID": 'C', "Name": "CSC", "SOFTREQ": 'T' },
    { "ID": 'I', "Name": "CSCI", "SOFTREQ": 'T' }
];