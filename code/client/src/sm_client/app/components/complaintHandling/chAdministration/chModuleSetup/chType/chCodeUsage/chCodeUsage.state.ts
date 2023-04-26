import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChCodeUsageComponent } from "./chCodeUsage.component";

export const chCodeUsageState: Ng2StateDeclaration = {
    name: 'app.chtype.chcodeusage',
    url: '/chcodeusage',
    component: ChCodeUsageComponent,
    abstract: true
}