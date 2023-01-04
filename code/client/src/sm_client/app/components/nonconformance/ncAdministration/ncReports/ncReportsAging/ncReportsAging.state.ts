import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcReportsAging} from './ncReportsAging.component';

export const ncReportsAgingState: Ng2StateDeclaration = { 
  name: "app.ncreports.ncreportsaging",
  url: "/ncreportsaging",
  component: NcReportsAging,
};