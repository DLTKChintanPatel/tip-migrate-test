import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardClosureList} from './standardClosureList.component';

export const standardClosureListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standardclosure.standardclosurelist",
  url: "/standardclosurelist",
  component: StandardClosureList
};