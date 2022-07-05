import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventLocationList} from './eventLocationList.component';

export const eventLocationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.eventlocation.eventlocationlist",
  url: "/eventlocationlist",
  component: EventLocationList
};