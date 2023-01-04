import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmRoomSetup} from './tmRoomSetup.component';

export const tmRoomSetupState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmroomsetup",
  url: "/tmroomsetup",
  component: TmRoomSetup,
  abstract: true
};