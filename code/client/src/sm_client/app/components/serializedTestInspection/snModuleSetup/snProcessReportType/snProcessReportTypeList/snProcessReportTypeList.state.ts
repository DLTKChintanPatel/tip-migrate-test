import {Ng2StateDeclaration} from "@uirouter/angular";
import {SnProcessReportTypeList} from './snProcessReportTypeList.component';

export const snProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.snprocreporttype.snprocreporttypelist",
  url: "/snprocreporttypelist",
  component: SnProcessReportTypeList
};