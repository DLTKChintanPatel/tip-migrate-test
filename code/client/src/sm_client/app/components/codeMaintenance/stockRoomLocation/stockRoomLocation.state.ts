import {Ng2StateDeclaration} from "@uirouter/angular";
import {StockRoomLocation} from './stockRoomLocation.component';

export const stockRoomLocationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroomlocation",
  url: "/stockroomlocation",
  component: StockRoomLocation,
  abstract: true
};