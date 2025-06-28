import { Ng2StateDeclaration } from "@uirouter/angular";
import { NcListComponent } from "../../../nonconformance/ncList/ncList.component";

export const sfeNcListState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfenonconformance.sfenclist',
  url:  '/sfenclist',
  component: NcListComponent,
};