import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmPersonnelMasterListComponent } from "./tmPersonnelMasterList.component";

export const tmPersonnelMasterListState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelmaster.tmpersonnelmasterlist",
  url: "/tmpersonnelmasterlist",
  component: TmPersonnelMasterListComponent
};