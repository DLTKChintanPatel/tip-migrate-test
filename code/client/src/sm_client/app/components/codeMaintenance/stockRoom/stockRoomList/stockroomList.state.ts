import {Ng2StateDeclaration} from "@uirouter/angular";
import {StockroomList} from './stockroomList.component';

export const stockroomListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroom.stockroomlist",
  url: "/stockroomlist",
  component: StockroomList
};