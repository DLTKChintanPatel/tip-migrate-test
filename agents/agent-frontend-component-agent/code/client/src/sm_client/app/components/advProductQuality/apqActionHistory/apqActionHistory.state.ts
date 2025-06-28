import {Ng2StateDeclaration} from "@uirouter/angular";
import { ApqActionHistoryComponent } from "./apqActionHistory.component";

export const apqActionHistoryState: Ng2StateDeclaration = {
  name: "app.advproductquality.apqactionhistory",
  url: "/apqactionhistory",
  component: ApqActionHistoryComponent
};