import {Ng2StateDeclaration} from "@uirouter/angular";
import { ChListing } from "./chListing.component";

export const chListingState: Ng2StateDeclaration = { 
  name: "app.chreports.chlisting",
  url: "/chlisting",
  component: ChListing,
};