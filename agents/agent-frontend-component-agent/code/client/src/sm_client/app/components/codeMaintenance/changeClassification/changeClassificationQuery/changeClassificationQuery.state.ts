import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangeClassificationQuery} from './changeClassificationQuery.component';

export const changeClassificationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changeclassification.changeclassificationquery",
  url: "/changeclassificationquery",
  component: ChangeClassificationQuery
};