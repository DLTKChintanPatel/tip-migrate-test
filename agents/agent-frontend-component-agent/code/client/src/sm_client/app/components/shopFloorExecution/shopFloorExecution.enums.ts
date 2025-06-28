import { TipBooleanType, TipLanguageElementType } from "../../types/tipBasicTypes";

export enum WORK_ORDER_FIND_FORM_CONTEXT {
    TRACEABILITY_MULTIPLE_WORK_ORDER = "TRACEABILITY_MULTIPLE_WORK_ORDER"
};

export enum MachineRetrievalMethods {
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


export const QEBase: TipLanguageElementType[] = [
    {
        "key":     "WO",
        "display": "WORK_ORDER"
    },
    {
        "key":     "SN",
        "display": "SERIAL_NUMBER"
    },
    {
        "key":     "PN",
        "display": "PART_NUMBER"
    },
    {
        "key":     "LO",
        "display": "LAST_OP_CODE"
    },
    {
        "key":     "NO",
        "display": "NEXT_OP_CODE"
    }, {
        "key":     "PLN",
        "display": "PLAN_NUMBER"
    }, {
        "key":     "PLR",
        "display": "PLAN_REVISION"
    }, {
        "key":     "LC",
        "display": "LOT_CODE"
    },
    {
        "key":     "NWC",
        "display": "NEXT_WORK_CENTER"
    }, {
        "key":     "LWC",
        "display": "LAST_WORK_CENTER"
    }, {
        "key":     "PJ",
        "display": "PROJECT"
    }, {
        "key":     "PLC",
        "display": "PLANNER_CODE"
    },
  ];


export enum GROUP_MANAGEMENT_VALIDATION {
    NOT_STARTED = "not started",
    COMPLETED = "completed",
    FAILED = "failed",
    DATA_SEGMENT_VALIDATION_FAILED = "failedWithDataSegment"
  }

