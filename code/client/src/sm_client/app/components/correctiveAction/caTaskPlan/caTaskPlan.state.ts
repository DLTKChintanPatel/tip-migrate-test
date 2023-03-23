import {Ng2StateDeclaration} from "@uirouter/angular";
import { CaTaskPlanComponent } from "./caTaskPlan.component";


export const CaTaskPlanState: Ng2StateDeclaration = {
  name: "app.correctiveaction.cataskplan",
  url: "/cataskplan",
  component: CaTaskPlanComponent,
  params: {
	"currentLetter":  null,
	"fromState":      null,
	"screenReadOnly": null
  }
};