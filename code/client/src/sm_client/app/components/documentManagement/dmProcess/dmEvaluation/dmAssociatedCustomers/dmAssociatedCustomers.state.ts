import { Ng2StateDeclaration } from '@uirouter/angular';
import { DmAssociatedCustomers } from './dmAssociatedCustomers.component';

export const dmAssociatedCustomersState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmevaluation.dmassociatedcustomers",
  url: "/dmassociatedcustomers",
  component: DmAssociatedCustomers,
};