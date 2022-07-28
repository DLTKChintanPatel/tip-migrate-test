import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqProcessReportTypeList} from './apqProcessReportTypeList.component';

export const apqProcessReportTypeListState: Ng2StateDeclaration = { 
  name: "app.apqprocessreporttype.apqprocessreporttypelist",
  url: "/apqprocessreporttypelist",
  component: ApqProcessReportTypeList
};