import {Ng2StateDeclaration} from "@uirouter/angular";
import {ApprRejectList} from './apprRejectList.component';

export const ApprRejectListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.apprreject.apprrejectlist",
  url: "/apprrejectlist",
  component: ApprRejectList
}