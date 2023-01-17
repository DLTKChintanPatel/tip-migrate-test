import {Ng2StateDeclaration} from "@uirouter/angular";
import { PersonnelMasterComponent } from "./personnelMaster.component";

export const personnelMasterState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelmaster.personnelmaster",
  url: "/personnelmaster",
  component: PersonnelMasterComponent
};