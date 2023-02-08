import {Ng2StateDeclaration} from "@uirouter/angular";
import {AngularPartGroup} from './angularPartGroup.component';

export const angularPartGroupState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.angularpartgroup",
  url: "/angularpartgroup",
  component: AngularPartGroup,
  abstract: true
};