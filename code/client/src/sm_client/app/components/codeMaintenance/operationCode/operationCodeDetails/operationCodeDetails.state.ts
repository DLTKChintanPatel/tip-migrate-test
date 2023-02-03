import {Ng2StateDeclaration} from "@uirouter/angular";
import { OperationCodeDetailsComponent } from "./operationCodeDetails.component";

export const operationCodeDetailsState: Ng2StateDeclaration = { 
  name: "app.operationcode.operationcodedetails",
  url: "/operationcodedetails",
  component: OperationCodeDetailsComponent
};

