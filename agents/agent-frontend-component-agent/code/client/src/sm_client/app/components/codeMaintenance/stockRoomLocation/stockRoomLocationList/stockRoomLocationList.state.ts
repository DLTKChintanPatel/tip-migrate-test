import {Ng2StateDeclaration} from "@uirouter/angular";
import {StockRoomLocationList} from './stockRoomLocationList.component';

export const stockRoomLocationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroomlocation.stockroomlocationlist",
  url: "/stockroomlocationlist",
  component: StockRoomLocationList
};