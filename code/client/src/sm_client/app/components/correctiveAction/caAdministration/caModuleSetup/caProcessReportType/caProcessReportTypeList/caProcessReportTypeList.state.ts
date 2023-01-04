import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaProcessReportTypeList} from './caProcessReportTypeList.component';

export const caProcessReportTypeListState: Ng2StateDeclaration = {
  name: "app.caprocessreporttype.caprocessreporttypelist",
  url: "/caprocessreporttypelist",
  component: CaProcessReportTypeList
};