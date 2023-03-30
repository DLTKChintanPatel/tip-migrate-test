import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpInspectResultComponent } from "../../../ipInspect/ipInspectResult/ipInspectResult.component";

export const sfeIpInspectResultState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfeipinspect.sfeipinspectresult',
  url:  '/sfeipinspectresult',
  component: IpInspectResultComponent,
};