import { BaseInterface } from "./baseInterface.model";

export class FmePreventionControl implements BaseInterface {
    fmePreventionControlPk?: number;
    preventionControl?: string;
    RStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}