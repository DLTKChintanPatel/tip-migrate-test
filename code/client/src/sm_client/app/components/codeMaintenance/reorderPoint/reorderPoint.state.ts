import {Ng2StateDeclaration} from "@uirouter/angular";
import {ReorderPoint} from './reorderPoint.component';

export const reorderPointState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.reorderpoint",
  url: "/reorderpoint",
  component: ReorderPoint
};