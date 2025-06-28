import {Ng2StateDeclaration} from "@uirouter/angular";
import {TitleOccupationQuery} from './titleOccupationQuery.component';

export const titleOccupationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.titleoccupation.titleoccupationquery",
  url: "/titleoccupationquery",
  component: TitleOccupationQuery
};