import {Ng2StateDeclaration} from "@uirouter/angular";
import {FailureModeList} from './failureModeList.component';

export const failureModeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.failuremode.failuremodelist",
  url: "/failuremodelist",
  component: FailureModeList
};