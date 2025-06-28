import { Ng2StateDeclaration } from "@uirouter/angular";
import { SmAssociatedDocumentsComponent } from './smAssociatedDocuments.component';

export const smAssociatedDocumentsState: Ng2StateDeclaration = {
  name: "app.suppliermaster.smassociateddocuments",
  url: "/smassociateddocuments",
  component: SmAssociatedDocumentsComponent
};