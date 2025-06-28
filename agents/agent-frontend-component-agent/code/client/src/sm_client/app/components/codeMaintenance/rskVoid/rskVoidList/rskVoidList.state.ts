import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskVoidList} from './rskVoidList.component';

export const rskVoidListState: Ng2StateDeclaration = { 
  name: "app.rskvoid.rskvoidlist",
  url: "/rskvoidlist",
  component: RskVoidList
};