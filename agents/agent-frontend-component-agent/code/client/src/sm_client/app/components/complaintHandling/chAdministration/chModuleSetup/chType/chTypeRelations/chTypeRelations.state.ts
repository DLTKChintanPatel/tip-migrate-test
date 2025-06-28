import { Ng2StateDeclaration } from "@uirouter/angular";
import { ChTypeRelationsComponent } from "./chTypeRelations.component";

export const chTypeRelationsState: Ng2StateDeclaration = {
    name: 'app.chtype.chtyperelations',
    url: '/chtyperelations',
    component: ChTypeRelationsComponent,
    abstract: true
}