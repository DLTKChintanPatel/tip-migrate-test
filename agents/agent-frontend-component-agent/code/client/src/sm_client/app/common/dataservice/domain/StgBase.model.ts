import { BaseInterface } from "./baseInterface.model";

export class StgBase implements BaseInterface {
      businessUnit?: string;
      rStatus?: string;
      transType?: string;
      errorCode?: number;
      errorMsgClob?: string;
      errorMsg?: string;
      //implement this if needed
      //private EnumTypes.AGENT_STAT agentStat;
      //savedClassProperties?: Map<String, List<ClassProperties> > ;
}