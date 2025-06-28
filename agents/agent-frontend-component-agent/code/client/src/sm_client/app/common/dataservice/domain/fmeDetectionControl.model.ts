import { BaseInterface } from "./baseInterface.model";

export class FmeDetectionControl implements BaseInterface {
    fmeDetectionControlPk?: number;
    detectionControl?: string;
    RStatus?: string;
    businessUnit?: string;
    revisedBy?: string;
    dateRevised?: string;
}