import { Ng2StateDeclaration } from "@uirouter/angular";
import { TcmWorkOrderRelationComponent } from './tcmWorkOrderRelation.component';

export const tcmWorkOrderRelationState: Ng2StateDeclaration = {
    name: 'app.tcmworkorderrelation',
    url: '/tcmworkorderrelation',
    component: TcmWorkOrderRelationComponent,
    abstract: true
};