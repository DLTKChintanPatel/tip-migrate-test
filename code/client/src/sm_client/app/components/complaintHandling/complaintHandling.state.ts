import {Ng2StateDeclaration} from "@uirouter/angular";
import { ComplaintHandlingComponent } from "./complaintHandling.component";

export const complaintHandlingState: Ng2StateDeclaration = {
  name: "app.complainthandling",
  url: "/complainthandling",
  component: ComplaintHandlingComponent,
  abstract: true
};