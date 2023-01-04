import {Ng2StateDeclaration} from "@uirouter/angular";
import {CauseCodeList} from './causeCodeList.component';

export const causeCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.causecode.causecodelist",
  url: "/causecodelist",
  component: CauseCodeList
};