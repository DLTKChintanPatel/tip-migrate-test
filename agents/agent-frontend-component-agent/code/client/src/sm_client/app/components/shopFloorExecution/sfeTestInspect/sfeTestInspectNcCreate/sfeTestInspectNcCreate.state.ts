import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeTestInspectNcCreateComponent } from "./sfeTestInspectNcCreate.component";

export const sfeTestInspectNcCreateState: Ng2StateDeclaration = {
  name: "app.shopfloorexecution.sfetestinspect.sfetestinspectnccreate",
  url: "/sfetestinspectnccreate",
  component: SfeTestInspectNcCreateComponent,
  params: {
    "accessType": null,
    "data": null ,
    "ncNumber": null,
    "ncsn": null,
  },
};