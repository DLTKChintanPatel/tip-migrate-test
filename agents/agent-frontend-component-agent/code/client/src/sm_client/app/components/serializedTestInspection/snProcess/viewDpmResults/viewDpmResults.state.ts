import {Ng2StateDeclaration} from "@uirouter/angular";
import {ViewDpmResults} from './viewDpmResults.component';

export const viewDpmResultsState: Ng2StateDeclaration = { 
  name: "app.viewdpmresults",
  url: "/viewdpmresults",
  component: ViewDpmResults,
  abstract: true
};