import {Ng2StateDeclaration} from "@uirouter/angular";
import {ViewDpmResultsList} from './viewDpmResultsList.component';

export const viewDpmResultsListState: Ng2StateDeclaration = { 
  name: "app.viewdpmresults.viewdpmresultslist",
  url: "/viewdpmresultslist",
  component: ViewDpmResultsList
};