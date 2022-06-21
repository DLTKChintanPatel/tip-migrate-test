import { BaseInterface } from "./baseInterface.model";



export interface GStandardDisp extends BaseInterface {

      GStandardDispPk?: number;
      uniquesn?: number;
      shortDesc?: string;
      standDispMtsn?: number;
      loginid?: string;
      ndate?: Date;
      businessUnit?: string;
      attachmentGrp?: number;
      attachmentGrpTemplate?: number;
      RStatus?: string;

}