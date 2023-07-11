import {Ng2StateDeclaration} from "@uirouter/angular";
import { MdManufacturingPlanListComponent } from "./mdManufacturingPlanList.component";

export const mdManufacturingPlanListState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdmanufacturingplan.mdmanufacturingplanlist",
  url: "/mdmanufacturingplanlist",
  component: MdManufacturingPlanListComponent,
  params: {
    "data": null
  }
};
