import {Ng2StateDeclaration} from "@uirouter/angular";
import {CriteriaStatus} from './criteriaStatus.component';

export const criteriaStatusState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.criteriastatus",
  url: "/criteriastatus",
  component: CriteriaStatus,
  abstract: true
};