import {Ng2StateDeclaration} from "@uirouter/angular";
import { SfeOrderStatusComponent } from "./sfeOrderStatus.component";

export const sfeOrderStatusState: Ng2StateDeclaration = {
  name: 'app.shopfloorexecution.sfeorderstatus',
  url:  '/sfeorderstatus',
  component: SfeOrderStatusComponent,
};