import {Ng2StateDeclaration} from "@uirouter/angular";
import {CauseCodeQuery} from './causeCodeQuery.component';

export const causeCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.causecode.causecodequery",
  url: "/causecodequery",
  component: CauseCodeQuery
};