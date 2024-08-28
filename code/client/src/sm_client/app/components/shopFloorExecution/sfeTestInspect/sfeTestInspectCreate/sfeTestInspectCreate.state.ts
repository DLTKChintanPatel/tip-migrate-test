import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeTestInspectCreateComponent } from "./sfeTestInspectCreate.component";

export const sfeTestInspectCreateState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfetestinspect.sfetestinspectcreate",
  url: "/sfetestinspectcreate",
  component: SfeTestInspectCreateComponent, 
  params: {
      'ncsn':     null,
      'ncNumber': null,
      'ncStatus': null
  }
};