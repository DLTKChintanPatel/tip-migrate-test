import { Ng2StateDeclaration } from "@uirouter/angular";
import { IpInspectComponent } from "../../ipInspect/ipInspect.component";

export const sfeIpInspectState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfeipinspect',
  url:  '/sfeipinspect',
  component: IpInspectComponent,
};