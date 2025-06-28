import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpTypeParamsList } from './iptypeParamsList.component';

export const ipTypeParamsListState: Ng2StateDeclaration = { 
  name: "app.iptypeparams.iptypeparamslist",
  url: "/iptypeparamslist",
  component: IpTypeParamsList
};