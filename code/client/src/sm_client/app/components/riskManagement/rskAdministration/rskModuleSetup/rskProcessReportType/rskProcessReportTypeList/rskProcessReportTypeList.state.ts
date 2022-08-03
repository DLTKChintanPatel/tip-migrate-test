import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskProcessReportTypeList} from './rskProcessReportTypeList.component';

export const rskProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.rskprocessreporttype.rskprocessreporttypelist",
  url: "/rskprocessreporttypelist",
  component: RskProcessReportTypeList
};