import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcProcessReportTypeList} from './ncProcessReportTypeList.component';

export const ncProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.ncprocessreporttype.ncprocessreporttypelist",
  url: "/ncprocessreporttypelist",
  component: NcProcessReportTypeList
};