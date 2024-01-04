import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaDiscrepancyComponent } from "./caDiscrepancy.component";

export const caDiscrepancyState: Ng2StateDeclaration = {
  name: "app.correctiveaction.cadiscrepancy",
  url: "/cadiscrepancy",
  component: CaDiscrepancyComponent,
  params: {
    "autoDisplayPopup82": false,
  }
};