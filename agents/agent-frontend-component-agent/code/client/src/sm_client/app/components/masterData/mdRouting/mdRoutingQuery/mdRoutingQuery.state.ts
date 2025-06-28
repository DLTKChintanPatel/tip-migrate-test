'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdRoutingQueryComponent } from "./mdRoutingQuery.component";

export const mdRoutingQueryState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdrouting.mdroutingquery",
  url: "/mdroutingquery",
  component: MdRoutingQueryComponent,
  params:   {
	"accessType": null,
	"module":     null
}
};