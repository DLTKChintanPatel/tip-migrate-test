import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcDiscrepancyComponent } from "./ncDiscrepancy.component";

export const NcDiscrepancyState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncdiscrepancy",
  url: "/ncdiscrepancy",
  component: NcDiscrepancyComponent,
  params: {
    "ncData":             null,
    "autoDisplayPopup75": false,
    "reverse":            false,
    "currentNumber":      null,
    "stateToReturn":      null,
    "autoDisplayPopup84": false,
  }
};