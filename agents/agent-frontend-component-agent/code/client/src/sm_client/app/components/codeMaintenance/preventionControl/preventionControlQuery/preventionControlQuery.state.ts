import {Ng2StateDeclaration} from "@uirouter/angular";
import {PreventionControlQuery} from './preventionControlQuery.component';

export const preventionControlQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.preventioncontrol.preventioncontrolquery",
  url: "/preventioncontrolquery",
  component: PreventionControlQuery
};