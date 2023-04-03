import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcList } from "../../../traceableConfigurationAngular/tcList/tcList.component";

export const sfeTcListState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetclist',
  url:  '/sfetclist',
  component: TcList,
  params: {
    "accessType": null
  },
};