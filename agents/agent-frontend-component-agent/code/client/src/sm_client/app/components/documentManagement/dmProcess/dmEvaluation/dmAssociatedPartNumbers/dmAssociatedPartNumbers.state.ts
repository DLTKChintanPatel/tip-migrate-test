import { Ng2StateDeclaration } from '@uirouter/angular';
import { DmAssociatedPartNumbers } from './dmAssociatedPartNumbers.component';

export const dmAssociatedPartNumbersState: Ng2StateDeclaration = {
  name: "app.documentmanagement.dmprocess.dmevaluation.dmassociatedpartnumbers",
  url: "/dmassociatedpartnumbers",
  component: DmAssociatedPartNumbers,
};