import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaVoidList} from './caVoidList.component';

export const caVoidListState: Ng2StateDeclaration = { 
  name: "app.cavoid.cavoidlist",
  url: "/cavoidlist",
  component: CaVoidList
};