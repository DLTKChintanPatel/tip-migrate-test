import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChProductComplaintComponent } from "./chProductComplaint.component";
export const chProductComplaintState: Ng2StateDeclaration = {
  name: "app.complainthandling.chproductcomplaint",
  url: "/chproductcomplaint",
  component: ChProductComplaintComponent,
  params: {
    "autoDisplayPopup83": false,
  }
};