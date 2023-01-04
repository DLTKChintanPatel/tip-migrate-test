import {Ng2StateDeclaration} from "@uirouter/angular";
import {RskVoidQuery} from './rskVoidQuery.component';

export const rskVoidQueryState: Ng2StateDeclaration = { 
  name: "app.rskvoid.rskvoidquery",
  url: "/rskvoidquery",
  component: RskVoidQuery
};