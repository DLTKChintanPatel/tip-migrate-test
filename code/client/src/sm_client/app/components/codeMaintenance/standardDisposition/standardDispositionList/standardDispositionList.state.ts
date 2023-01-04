import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardDispositionList} from './standardDispositionList.component';

export const standardDispositionListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standarddisposition.standarddispositionlist",
  url: "/standarddispositionlist",
  component: StandardDispositionList
};