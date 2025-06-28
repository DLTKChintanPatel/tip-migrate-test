import { Ng2StateDeclaration } from "@uirouter/angular";
import { TestInspectComponent } from "./testInspect.component";

export const testInspectState: Ng2StateDeclaration = {
    name : "app.testinspect",
    url: "/testinspect",
    component: TestInspectComponent,
    abstract: true
};