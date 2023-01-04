import {Ng2StateDeclaration} from "@uirouter/angular";
import {PreventionControl} from './preventionControl.component';

export const preventionControlState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.preventioncontrol",
  url: "/preventioncontrol",
  component: PreventionControl,
  abstract: true
};