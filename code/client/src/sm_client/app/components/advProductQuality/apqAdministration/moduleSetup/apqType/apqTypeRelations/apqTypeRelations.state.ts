import { Ng2StateDeclaration } from "@uirouter/angular";
import { ApqTypeRelations } from './apqTypeRelations.component';

export const apqTypeRelationsState: Ng2StateDeclaration = {
  name: "app.apqtype.apqtyperelations",
  url: "/apqtyperelations",
  component: ApqTypeRelations,
  abstract: true
};
