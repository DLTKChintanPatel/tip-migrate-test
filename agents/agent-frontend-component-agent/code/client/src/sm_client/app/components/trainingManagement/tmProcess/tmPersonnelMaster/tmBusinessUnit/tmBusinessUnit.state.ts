import {Ng2StateDeclaration} from "@uirouter/angular";
import { TmBusinessUnitComponent } from "./tmBusinessUnit.component";

export const tmBusinessUnitState: Ng2StateDeclaration = { 
  name: "app.trainingmanagement.tmpersonnelmaster.tmbusinessunit",
  url: "/tmbusinessunit",
  component: TmBusinessUnitComponent
};