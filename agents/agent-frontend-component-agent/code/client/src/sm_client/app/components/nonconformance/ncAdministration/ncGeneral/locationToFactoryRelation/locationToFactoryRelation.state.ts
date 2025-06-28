import { Ng2StateDeclaration } from "@uirouter/angular";
import { LocationToFactoryRelationComponent } from "./locationToFactoryRelation.component";

export const locationToFactoryRelationState: Ng2StateDeclaration = { 
  name: "app.locationtofactoryrelation",
  url: "/locationtofactoryrelation",
  component: LocationToFactoryRelationComponent,
  abstract: true
};