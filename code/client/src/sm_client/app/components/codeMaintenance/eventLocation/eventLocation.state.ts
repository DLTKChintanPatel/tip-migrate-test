import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventLocation} from './eventLocation.component';

export const eventLocationState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.eventlocation",
  url: "/eventlocation",
  component: EventLocation,
  abstract: true
};