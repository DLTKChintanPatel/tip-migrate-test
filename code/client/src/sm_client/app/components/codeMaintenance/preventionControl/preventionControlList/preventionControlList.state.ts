import {Ng2StateDeclaration} from "@uirouter/angular";
import {PreventionControlList} from './preventionControlList.component';

export const preventionControlListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.preventioncontrol.preventioncontrollist",
  url: "/preventioncontrollist",
  component: PreventionControlList
};