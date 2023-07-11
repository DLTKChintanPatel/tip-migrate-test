import { Ng2StateDeclaration } from "@uirouter/angular";
import { SupplierRecoveryComponent } from "../../supplierManagement/supplierRecovery/supplierRecovery.component";

export const smSupplierRecoveryState: Ng2StateDeclaration = {
  name: "app.suppliermaster.smsupplierrecovery",
  url: "/smsupplierrecovery",
  component: SupplierRecoveryComponent,
  params: {
    "menuAccessKey": "SRtsSupplierRecovery7"
  }
};