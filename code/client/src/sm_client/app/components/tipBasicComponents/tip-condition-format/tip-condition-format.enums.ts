import { ConditionFormatColumn } from "./tip-condition-format.types";

export enum CONDITIONAL_FORMAT_OPERATION_GROUPS {
    text =           'text',
    tcmDate =        'tcmDate',
    numeric =        'numeric',
    fmSegmentType =  'fmSegmentType',
    eventType =      'eventType',
    controlType =    'controlType',
    date =           'date',
    transactionType ='transactionType',
    escDate =        'escDate',
    list =           'list'
};


export enum CONDITIONAL_FORMAT_MODULE_NAMES {
    TCM_INVENTORY_MASTER = "TCM_INVENTORY_MASTER",
    TCM_VIEW_TRANSACTION = "TCM_VIEW_TRANSACTION",
    TCM_VIEW_ALLOCATION =  "TCM_VIEW_ALLOCATION",
    FLEET_MANAGEMENT =     "FM",
    NONCONFORMANCE =       "NC",
    CORRECTIVE_ACTION =    "CA",
    SHOP_FLOOR =           "SFE"
};

const columnMapPartNumberShelfLife = new Map([
    ["partNumber", [{
        "operation":   'text',
        "columnValue": 'partNumber'
    }]],
    ["shelfLifeExpirationDate", [{
        "operation":   'tcmDate',
        "columnValue": 'shelfLifeExpirationDate'
    }]]
]);

const partNumberColumn = {
    "operation":   'text',
    "columnValue": 'partNumber'
}

const shelfLifeExpirationDate = {
    "operation":   'tcmDate',
    "columnValue": 'shelfLifeExpirationDate'
}

const handlingLifeExpirationDate = {
    "operation":   'tcmDate',
    "columnValue": 'handlingLifeExpirationDate'
}

const roomTemperatureExpirationDate = {
    "operation":   'tcmDate',
    "columnValue": 'roomTemperatureExpirationDate'
}

const shelfLifeWipExpirationDate = {
    "operation":   'tcmDate',
    "columnValue": 'shelfLifeWipExpirationDate'
}

const coolerExpirationDate = {
    "operation":   'tcmDate',
    "columnValue": 'coolerExpirationDate'
}

const remainingRoomMinutes = {
    "operation":   'numeric',
    "columnValue": 'remainingRoomMinutes'
}

const inventoryStatus = {
    "operation":   'text',
    "columnValue": 'inventoryStatus'
}

const transactionType = {
    "operation":   'transactionType',
    "columnValue": 'transactionType'
}

const remainingCoolerMinutes = {
    "operation":   'numeric',
    "columnValue": 'remainingCoolerMinutes'
}

const matHandlingExpLifeDate = {
    "operation":   'tcmDate',
    "columnValue": 'matHandlingExpLifeDate'
}

const dateCured = {
    "operation":   'date',
    "columnValue": 'dateCured'
}

const segmentName = {
    "operation":   'text',
    "columnValue": 'segmentName'
}

const segmentType = {
    "operation":   'fmSegmentType',
    "columnValue": 'segmentType'
}

const intervalHours = {
    "operation":   'numeric',
    "columnValue": 'intervalHours'
}

const intervalHoursWarn = {
    "operation":   'numeric',
    "columnValue": 'intervalHoursWarn'
}

const intervalHoursLifeLimit = {
    "operation":   'numeric',
    "columnValue": 'intervalHoursLifeLimit'
}

const intervalHoursLifeLimitWarn = {
    "operation":   'numeric',
    "columnValue": 'intervalHoursLifeLimitWarn'
}

const intervalUse = {
    "operation":   'numeric',
    "columnValue": 'intervalUse'
}

const intervalUseWarn = {
    "operation":   'numeric',
    "columnValue": 'intervalUseWarn'
}

const intervalUseLifeLimit = {
    "operation":   'numeric',
    "columnValue": 'intervalUseLifeLimit'
}

const intervalUseLifeLimitWarn = {
    "operation":   'numeric',
    "columnValue": 'intervalUseLifeLimitWarn'
}

const ncNextEscDate = {
    "operation":   'escDate',
    "columnValue": 'ncNextEscDate'
}

const ncPriority = {
    "operation":   'numeric',
    "columnValue": 'ncPriority'
}

const ncStatus = {
    "operation":   'list',
    "columnValue": 'ncStatus'
}

const caNextEscDate = {
    "operation":   'escDate',
    "columnValue": 'caNextEscDate'
}

const caPriority = {
    "operation":   'numeric',
    "columnValue": 'caPriority'
}

const caStatus = {
    "operation":   'list',
    "columnValue": 'caStatus'
}

const storageLifeExpirationDate = {
    "operation":   'tcmDate',
    "columnValue": 'storageLifeExpirationDate'
}

const remainingHandlingLifeMinutes = {
    "operation":   'numeric',
    "columnValue": 'remainingHandlingLifeMinutes'
}

export const CONDITIONAL_FORMAT_COLUMN_MAP: Map<string, Map<string, ConditionFormatColumn>> = new Map([
    ["TCM_INVENTORY_MASTER", new Map([
        ["partNumber", partNumberColumn],
        ["shelfLifeExpirationDate", shelfLifeExpirationDate],
        ["storageLifeExpirationDate", storageLifeExpirationDate],
        ["remainingHandlingLifeMinutes", remainingHandlingLifeMinutes]
        ])
    ],
    ["TCM_VIEW_TRANSACTION", new Map([
        ["partNumber", partNumberColumn],
        ["shelfLifeExpirationDate", shelfLifeExpirationDate],
        ["coolerExpirationDate", coolerExpirationDate],
        ["roomTemperatureExpirationDate", roomTemperatureExpirationDate],
        ["shelfLifeWipExpirationDate", shelfLifeWipExpirationDate],
        ["remainingRoomMinutes", remainingRoomMinutes],
        ["inventoryStatus", inventoryStatus],
        ["transactionType", transactionType],
        ["remainingHandlingLifeMinutes", remainingHandlingLifeMinutes],
        ["handlingLifeExpirationDate", handlingLifeExpirationDate]
        ])
    ],
    ["TCM_VIEW_ALLOCATION", new Map([
        ["partNumber", partNumberColumn],
        ["shelfLifeExpirationDate", shelfLifeExpirationDate],
        ["coolerExpirationDate", coolerExpirationDate],
        ["roomTemperatureExpirationDate", roomTemperatureExpirationDate],
        ["shelfLifeWipExpirationDate", shelfLifeWipExpirationDate],
        ["remainingCoolerMinutes", remainingCoolerMinutes],
        ["matHandlingExpLifeDate", matHandlingExpLifeDate],
        ["dateCured", dateCured]
        ])
    ],
    ["FM", new Map([
        ["segmentName", segmentName],
        ["segmentType", segmentType],
        ["intervalHours", intervalHours],
        ["intervalHoursWarn", intervalHoursWarn],
        ["intervalHoursLifeLimit", intervalHoursLifeLimit],
        ["intervalHoursLifeLimitWarn", intervalHoursLifeLimitWarn],
        ["intervalUse", intervalUse],
        ["intervalUseWarn", intervalUseWarn],
        ["intervalUseLifeLimit", intervalUseLifeLimit],
        ["intervalUseLifeLimitWarn", intervalUseLifeLimitWarn]
        ])
    ],
    ["NC", new Map([
        ["ncNextEscDate", ncNextEscDate],
        ["ncPriority", ncPriority],
        ["ncStatus", ncStatus]
        ])
    ],
    ["CA", new Map([
        ["caNextEscDate", caNextEscDate],
        ["caPriority", caPriority],
        ["caStatus", caStatus]
        ])
    ],
]);

