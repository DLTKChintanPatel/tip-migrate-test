import { BaseInterface } from "./baseInterface.model";

export class GFindingCodes implements BaseInterface {
      GFindingCodesPk?:number;
      findingCode?:string;
      businessUnit?:string;
      findingCodeDesc?:string;
      isReplacementFinding?:string;
      isDfltReplacementFinding?:string;
      RStatus?:string;
      revisedBy?:string;
      dateRevised?:Date;

}