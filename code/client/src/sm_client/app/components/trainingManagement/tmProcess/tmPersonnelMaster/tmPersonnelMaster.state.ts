import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmPersonnelMasterComponent } from "./tmPersonnelMaster.component";

export const tmPersonnelMasterState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelmaster",
  url: "/tmpersonnelmaster",
  component: TmPersonnelMasterComponent,
  abstract: true
};