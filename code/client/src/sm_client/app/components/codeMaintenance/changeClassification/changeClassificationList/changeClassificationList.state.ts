import {Ng2StateDeclaration} from "@uirouter/angular";
import {ChangeClassificationList} from './changeClassificationList.component';

export const changeClassificationListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.changeclassification.changeclassificationlist",
  url: "/changeclassificationlist",
  component: ChangeClassificationList
};