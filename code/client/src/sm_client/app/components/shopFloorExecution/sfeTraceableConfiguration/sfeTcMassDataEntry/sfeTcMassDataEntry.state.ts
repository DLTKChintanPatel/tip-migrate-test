import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcMassDataEntry } from "../../../traceableConfigurationAngular/tcMassDataEntry/tcMassDataEntry.component";

export const sfeTcMassDataEntryState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfetraceableconfiguration.sfetcmassdataentry',
  url:  '/sfetcmassdataentry',
  component: TcMassDataEntry,
};