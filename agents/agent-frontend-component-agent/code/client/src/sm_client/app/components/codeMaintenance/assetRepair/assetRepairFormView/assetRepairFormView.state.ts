import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetRepairFormView} from './assetRepairFormView.component';

export const assetRepairFormViewState: Ng2StateDeclaration = { 
  name: "app.assetrepair.assetrepairformview",
  url: "/assetrepairformview",
  component: AssetRepairFormView,
  params: {
    "ncsn":     null,
    "ncNumber": null,
    "ncStatus": null
  }
};