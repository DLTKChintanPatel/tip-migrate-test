import {Ng2StateDeclaration} from "@uirouter/angular";
import { OperationCodeComponent } from "./operationCode.component";


export const operationCodeState: Ng2StateDeclaration = { 
  name: "app.operationcode",
  url: "/operationcode",
  component: OperationCodeComponent,
  abstract: true
};



