import {Ng2StateDeclaration} from "@uirouter/angular";
import {BinLocationQuery} from './binLocationQuery.component';

export const BinLocationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.binlocation.binlocationquery",
  url: "/binlocationquery",
  component: BinLocationQuery
};