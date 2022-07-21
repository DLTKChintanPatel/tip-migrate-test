import { BaseInterface } from "./baseInterface.model";


export interface TmRoomSetup extends BaseInterface {
     tmRoomSetupPk?: number;
     roomSetup?: string;
     roomSetupDesc?: string;
     businessUnit?: string;
     RStatus?: string;
     dateRevised?: Date;
     revisedBy?: string;
}