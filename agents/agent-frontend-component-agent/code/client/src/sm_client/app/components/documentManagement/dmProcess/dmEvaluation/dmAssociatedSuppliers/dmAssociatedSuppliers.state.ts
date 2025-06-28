import { Ng2StateDeclaration } from '@uirouter/angular';
import { DmAssociatedSuppliers } from './dmAssociatedSuppliers.component';

export const dmAssociatedSuppliersState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmevaluation.dmassociatedsuppliers",
  url: "/dmassociatedsuppliers",
  component: DmAssociatedSuppliers,
};