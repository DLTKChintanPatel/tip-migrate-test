import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcDetail } from "src/sm_client/app/components/traceableConfigurationAngular/tcDetail/tcDetail.component";

export const uiConfigTcDetailState: Ng2StateDeclaration = { 
  name: "app.snparams.snparamsuiconfig.tcdetail",
  url: "/tcdetail",
  component: TcDetail
};