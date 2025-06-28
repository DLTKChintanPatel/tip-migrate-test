import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpInspectListComponent } from "../../../ipInspect/ipInspectList/ipInspectList.component";

export const sfeIpInspectListState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectlist',
  url:  '/sfeipinspectlist',
  component: IpInspectListComponent,
};