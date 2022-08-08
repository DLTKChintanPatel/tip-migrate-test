import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaReportsListing} from './caReportsListing.component';

export const caReportsListingState: Ng2StateDeclaration = {
  name: "app.careports.careportslisting",
  url: "/careportslisting",
  component: CaReportsListing
};
