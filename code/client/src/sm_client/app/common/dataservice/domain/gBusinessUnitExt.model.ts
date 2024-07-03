import { BaseInterface } from "./baseInterface.model";

export class GBusinessUnitExt implements BaseInterface{
    gbusinessUnitPk?: number;
    businessUnit?: string;
    businessUnitRev?: number;
    timeZoneId?: string;
    sendLaborChargingDataExt?: string;
    sftUsername?: string;
    sftPassword?: string;
    sftApiBaseUrl? : string;
    sftApiKey? : string;
    hostMatConsumption? : string;
    sfeActionItemEmailTemplate? : string;
    activateAcByProgCode? : string;
    enableExternalLink?: string;
    agentServer?: string;
    prvntNonHostStepLaborChrg?: string;
    sfeClockOnAutoPrompt?: string;
    enableEmailAgent?: string;
    suppHostOrderForWip?: string;
    suppHostOrderForCompleted?: string;
    dfltItemType?: string;
}