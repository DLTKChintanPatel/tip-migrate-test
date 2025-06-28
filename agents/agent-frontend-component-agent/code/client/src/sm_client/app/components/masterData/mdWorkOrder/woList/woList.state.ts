'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOListComponent } from "./woList.component";

export const woListState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.wolist",
  url: "/wolist",
  component: WOListComponent,
};