import {Ng2StateDeclaration} from "@uirouter/angular";
import {FmeProcessReportTypeList} from './fmeProcessReportTypeList.component';

export const fmeProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.fmeprocessreporttype.fmeprocessreporttypelist",
  url: "/fmeprocessreporttypelist",
  component: FmeProcessReportTypeList
};