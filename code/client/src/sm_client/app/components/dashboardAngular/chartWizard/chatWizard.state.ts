import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChartWizardComponent } from "./ChartWizard.component";

export const chartWizardState: Ng2StateDeclaration = {
  name: "app.dashboardchartWizard",
  url: "/dashboardchartWizard",
  component: ChartWizardComponent,
};