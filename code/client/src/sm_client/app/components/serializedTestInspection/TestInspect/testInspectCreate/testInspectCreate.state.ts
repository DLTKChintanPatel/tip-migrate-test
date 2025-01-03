import { Ng2StateDeclaration } from "@uirouter/angular";
import { TestInspectCreateComponent } from "./testInspectCreate.component";

export const testInspectCreateState: Ng2StateDeclaration = {
    name: "app.testinspect.testinspectcreate",
    url: "/testinspectcreate",
    component: TestInspectCreateComponent, 
    params: {
        'ncsn':     null,
        'ncNumber': null,
        'ncStatus': null
    }
  };