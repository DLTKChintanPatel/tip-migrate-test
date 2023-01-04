import {Ng2StateDeclaration} from "@uirouter/angular";
import {Stockroom} from './stockroom.component';

export const stockroomState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroom",
  url: "/stockroom",
  component: Stockroom,
  abstract: true
};