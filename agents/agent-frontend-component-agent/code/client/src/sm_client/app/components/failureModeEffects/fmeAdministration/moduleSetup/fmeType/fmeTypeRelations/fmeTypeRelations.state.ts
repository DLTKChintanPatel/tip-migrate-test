import { Ng2StateDeclaration } from "@uirouter/angular";
import { FmeTypeRelationsComponent } from './fmeTypeRelations.component';

export const fmeTypeRelationsState: Ng2StateDeclaration = {
    name: 'app.fmetype.fmetyperelations',
    url: '/fmetyperelations',
    component: FmeTypeRelationsComponent,
    abstract: true
};