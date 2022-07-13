import {Ng2StateDeclaration} from "@uirouter/angular";
import {TmRoomSetupList} from './tmRoomSetupList.component';

export const tmRoomSetupListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.tmroomsetup.tmroomsetuplist",
  url: "/tmroomsetuplist",
  component: TmRoomSetupList
};