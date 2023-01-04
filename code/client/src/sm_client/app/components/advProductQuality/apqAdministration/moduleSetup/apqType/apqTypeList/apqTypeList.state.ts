import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApqTypeList} from './apqTypeList.component';

export const apqTypeListState: Ng2StateDeclaration = { 
  name: "app.apqtype.apqtypelist",
  url: "/apqtypelist",
  component: ApqTypeList
};