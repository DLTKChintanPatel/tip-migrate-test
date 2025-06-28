import { BaseInterface } from "./baseInterface.model";

export interface SpcMachines extends BaseInterface {
    spcMachinesPk?: number;
    machine?: string;
    machineDesc?: string;
    rStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}