import { Ng2StateDeclaration } from '@uirouter/angular';
import { RskTypeRelationsComponent } from './rskTypeRelations.component';

export const rskTypeRelationsState: Ng2StateDeclaration = {
  name: "app.rsktype.rsktyperelations",
  url: "/rsktyperelations",
  component: RskTypeRelationsComponent,
  abstract: true
};