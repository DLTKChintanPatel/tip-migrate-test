import {Ng2StateDeclaration} from "@uirouter/angular";
import { NcDispositionComponent } from "./ncDisposition.component";

export const NcDispositionState: Ng2StateDeclaration = {
  name: "app.nonconformance.ncdisposition",
  url: "/ncdisposition",
  component: NcDispositionComponent,
  params: {
    "reverse":       false,
    "currentNumber": null,
    "ncsn":          null,
    "autoDisplayPopup84": false,
    "stateToReturn":        null
  }
};