import { Ng2StateDeclaration } from '@uirouter/angular';
import { CmTypeRelationsComponent } from './cmTypeRelations.component';

export const cmTypeRelationsState: Ng2StateDeclaration = {
  name: "app.cmtype.cmtyperelations",
  url: "/cmtyperelations",
  component: CmTypeRelationsComponent,
  abstract: true
};