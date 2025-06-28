import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcVoidList} from './ncVoidList.component';

export const ncVoidListState: Ng2StateDeclaration = { 
  name: "app.ncvoid.ncvoidlist",
  url: "/ncvoidlist",
  component: NcVoidList
};