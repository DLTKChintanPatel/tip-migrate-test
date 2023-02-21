import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaFollowUpComponent } from "./caFollowUp.component";

export const caFollowUpState: Ng2StateDeclaration = {
  name: "app.correctiveaction.cafollowup",
  url: "/cafollowup",
  component: CaFollowUpComponent,
};