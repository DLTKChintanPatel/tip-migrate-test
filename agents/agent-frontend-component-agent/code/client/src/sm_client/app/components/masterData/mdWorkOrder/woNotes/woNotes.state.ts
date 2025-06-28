'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { WONotesComponent } from "./woNotes.component";


export const woNotesState: Ng2StateDeclaration = { 
  name: "app.masterdata.mdworkorder.wonotes",
  url: "/wonotes",
  component: WONotesComponent,
};