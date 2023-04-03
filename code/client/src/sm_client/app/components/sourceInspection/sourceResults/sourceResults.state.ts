import {Ng2StateDeclaration} from "@uirouter/angular";
import { SourceResultsComponent } from "./sourceResults.component";

export const sourceResultsnState: Ng2StateDeclaration = { 
  name: "app.sourceinspection.sourceresults",
  url: "/sourceinspection",
  component: SourceResultsComponent,
  params: { data: null, fromState: null, readOnly: false }
};