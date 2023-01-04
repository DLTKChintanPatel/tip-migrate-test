import {Ng2StateDeclaration} from "@uirouter/angular";
import {StockroomFormView} from './stockroomFormView.component';

export const stockroomFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.stockroom.stockroomformview",
  url: "/stockroomformview",
  component: StockroomFormView
};