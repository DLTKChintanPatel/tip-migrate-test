import {Ng2StateDeclaration} from "@uirouter/angular";
import {TitleOccupation} from './titleOccupation.component';

export const titleOccupationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.titleoccupation",
  url: "/titleoccupation",
  component: TitleOccupation,
  abstract: true
};