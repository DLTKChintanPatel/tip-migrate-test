import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcManageIndentureComponent } from "./tcManageIndenture.component";

export const tcManageIndentureState: Ng2StateDeclaration = {
    name: "app.traceableconfiguration.tcmanageindenture",
    url: "/tcmanageindenture",
    component: TcManageIndentureComponent,
    abstract: true
}