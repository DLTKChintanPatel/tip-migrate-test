import {Ng2StateDeclaration} from "@uirouter/angular";
import { DataManagerComponent } from "./dataManager.component";

export const dataManagerState: Ng2StateDeclaration = {
  name: "app.dashboarddataManager",
  url: "/dataManager",
  component: DataManagerComponent,
};