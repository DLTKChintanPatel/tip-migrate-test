import { Ng2StateDeclaration } from "@uirouter/angular";
import { SfeTestInspectNcCreateComponent } from "../../../shopFloorExecution/sfeTestInspect/sfeTestInspectNcCreate/sfeTestInspectNcCreate.component";

export const testInspectionNcCreateState: Ng2StateDeclaration = {
    name: 'app.testinspect.testinspectnccreate',
    url:  '/testinspectnccreate',
    component: SfeTestInspectNcCreateComponent,
    params: {
      "accessType": null,
      "data": null,
    },
  };