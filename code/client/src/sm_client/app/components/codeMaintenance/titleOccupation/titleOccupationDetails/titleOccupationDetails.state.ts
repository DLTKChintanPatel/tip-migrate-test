import {Ng2StateDeclaration} from "@uirouter/angular";
import {TitleOccupationDetails} from './titleOccupationDetails.component';

export const titleOccupationDetailsState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.titleoccupation.titleoccupationdetails",
  url: "/titleoccupationdetails",
  component: TitleOccupationDetails
};