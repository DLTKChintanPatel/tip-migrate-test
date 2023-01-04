import {Ng2StateDeclaration} from "@uirouter/angular";
import {StockRoomLocationQuery} from './stockRoomLocationQuery.component';

export const stockRoomLocationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroomlocation.stockroomlocationquery",
  url: "/stockroomlocationquery",
  component: StockRoomLocationQuery
};