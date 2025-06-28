'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdRoutingListComponent } from "./mdRoutingList.component";

export const mdRoutingListState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdrouting.mdroutinglist",
  url: "/mdroutinglist",
  component: MdRoutingListComponent
};