import {Ng2StateDeclaration} from "@uirouter/angular";
import {StockroomQuery} from './stockroomQuery.component';

export const stockroomQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroom.stockroomquery",
  url: "/stockroomquery",
  component: StockroomQuery
};