'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WOPickListComponent } from "./woPickList.component";

export const woPickListState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.wopicklist",
  url: "/wopicklist",
  component: WOPickListComponent,
};