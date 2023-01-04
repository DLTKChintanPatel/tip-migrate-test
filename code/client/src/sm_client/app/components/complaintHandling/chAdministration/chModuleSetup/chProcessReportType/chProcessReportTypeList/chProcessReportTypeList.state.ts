import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChProcessReportTypeList} from './chProcessReportTypeList.component';

export const chProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.chprocessreporttype.chprocessreporttypelist",
  url: "/chprocessreporttypelist",
  component: ChProcessReportTypeList
};