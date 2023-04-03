import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcDetail } from "../../../traceableConfigurationAngular/tcDetail/tcDetail.component";

export const sfeTcDetailState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail',
  url:  '/sfetcdetail',
  component: TcDetail,
  params: {
    "serialNum":  null,
    "partNumber": null,
    "snSetup":    null,
    "snPwadmin":  null,
    "ulsn":       null,
    "accessType": null
   },
};