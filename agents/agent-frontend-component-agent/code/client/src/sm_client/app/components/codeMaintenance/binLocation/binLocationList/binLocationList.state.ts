import {Ng2StateDeclaration} from "@uirouter/angular";
import {BinLocationList} from './binLocationList.component';

export const BinLocationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.binlocation.binlocationlist",
  url: "/binlocationlist",
  component: BinLocationList
}