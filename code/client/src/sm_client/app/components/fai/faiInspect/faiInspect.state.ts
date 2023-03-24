import { Ng2StateDeclaration } from "@uirouter/angular";
import { FaiInspectComponent } from "./faiInspect.component";

export const faiInspectState: Ng2StateDeclaration = {
    name: 'app.fai.faiinspect',
    url: '/faiinspect',
    component: FaiInspectComponent,
}