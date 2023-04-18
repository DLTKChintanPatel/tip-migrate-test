// LINT_TAG 9D1FCA77CBBB7E621C61A117D48D7ABB4C7EFC78A26C180FA44CD8E09EA0A07B
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SpcPastResultsListComponent } from "./spcPastResultsList.component";

export const spcPastResultsListState: Ng2StateDeclaration = { 
  name: "app.statisticalprocesscontrol.spcpastresults.spcpastresultslist",
  url: "/spcpastresultslist",
  component: SpcPastResultsListComponent
};
