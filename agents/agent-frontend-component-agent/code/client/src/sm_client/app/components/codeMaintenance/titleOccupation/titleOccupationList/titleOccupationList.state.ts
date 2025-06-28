import {Ng2StateDeclaration} from "@uirouter/angular";
import {TitleOccupationList} from './titleOccupationList.component';

export const titleOccupationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.titleoccupation.titleoccupationlist",
  url: "/titleoccupationlist",
  component: TitleOccupationList
};