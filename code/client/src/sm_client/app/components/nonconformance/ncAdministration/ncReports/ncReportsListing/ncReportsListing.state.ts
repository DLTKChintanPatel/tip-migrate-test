import {Ng2StateDeclaration} from "@uirouter/angular";
import {NcReportsListing} from './ncReportsListing.component';

export const ncReportsListingState: Ng2StateDeclaration = { 
  name: "app.ncreports.ncreportslisting",
  url: "/ncreportslisting",
  component: NcReportsListing,
};