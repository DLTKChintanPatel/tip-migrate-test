import { BaseInterface } from "./baseInterface.model"; 

export interface ChEnvironment extends BaseInterface {
    chEnvironmentPk?: number;
    environment?: string;
    businessUnit?: string;
    environmentDesc?: string;
    RStatus?: string;
    revisedBy?: string;
    dateRevised?: string;
}