import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventLocationQuery} from './eventLocationQuery.component';

export const eventLocationQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.eventlocation.eventlocationquery",
  url: "/eventlocationquery",
  component: EventLocationQuery
};