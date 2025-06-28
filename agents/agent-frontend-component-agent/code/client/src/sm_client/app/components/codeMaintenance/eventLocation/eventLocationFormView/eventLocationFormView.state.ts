import {Ng2StateDeclaration} from "@uirouter/angular";
import {EventLocationFormView} from './eventLocationFormView.component';

export const eventLocationFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.eventlocation.eventlocationformview",
  url: "/eventlocationformview",
  component: EventLocationFormView
};