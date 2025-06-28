import { Ng2StateDeclaration } from "@uirouter/angular";
import { FaiComponent } from "./fai.component";

export const faiState: Ng2StateDeclaration = {
    name: 'app.fai',
    url: '/fai',
    component: FaiComponent,
    abstract: true
}