import {Ng2StateDeclaration} from "@uirouter/angular";
import {PartGroup} from './partGroup.component';

export const partGroupState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.partgroup",
  url: "/partgroup",
  component: PartGroup,
  abstract: true
};