import {Ng2StateDeclaration} from "@uirouter/angular";
import {CmProcessReportTypeList} from './cmProcessReportTypeList.component';

export const cmProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.cmprocessreporttype.cmprocessreporttypelist",
  url: "/cmprocessreporttypelist",
  component: CmProcessReportTypeList
};