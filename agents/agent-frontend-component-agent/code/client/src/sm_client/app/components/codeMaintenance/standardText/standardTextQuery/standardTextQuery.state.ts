import {Ng2StateDeclaration} from "@uirouter/angular";
import {StandardTextQuery} from './standardTextQuery.component';

export const standardTextQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.standardtext.standardtextquery",
  url: "/standardtextquery",
  component: StandardTextQuery
};