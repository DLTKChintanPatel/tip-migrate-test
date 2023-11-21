// LINT_TAG 4AE26BA588300B8B55F7A02C7E866ECB80BFEEAF353F577051D65F3C5A0B624B
'use strict';

import {Ng2StateDeclaration} from "@uirouter/angular";
import { SpcPastResultsQueryComponent } from "./spcPastResultsQuery.component";

export const spcPastResultsQueryState: Ng2StateDeclaration = { 
  name: "app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery",
  url: "/spcpastresultsquery",
  component: SpcPastResultsQueryComponent,
  params: {
      "sessionSn": null,
  }   
};
