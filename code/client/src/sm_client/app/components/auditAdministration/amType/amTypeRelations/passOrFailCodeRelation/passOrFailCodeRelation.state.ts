import { Ng2StateDeclaration } from '@uirouter/angular';
import { PassOrFailCodeRelationComponent } from './passOrFailCodeRelation.component';

export const passOrFailCodeRelationState: Ng2StateDeclaration = {
  name: "app.amtype.amtyperelations.passorfailcoderelation",
  url: "/passorfailcoderelation",
  component: PassOrFailCodeRelationComponent,
};