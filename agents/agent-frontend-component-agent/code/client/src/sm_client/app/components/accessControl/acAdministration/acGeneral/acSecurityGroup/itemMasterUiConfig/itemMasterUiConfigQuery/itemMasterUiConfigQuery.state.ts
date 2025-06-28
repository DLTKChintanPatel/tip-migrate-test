// // LINT_TAG F3F71802DDDAEBECEDF5BED0E4C6657D08924881B046B7FDFDB398DE5D3EC1E2

import { Ng2StateDeclaration } from "@uirouter/angular";
import { ItemMasterQuery } from "../../../../../../codeMaintenance/itemMaster/itemMasterQuery/itemMasterQuery.component";

export const itemMasterUiConfigQueryState: Ng2StateDeclaration = { 
  name: "app.accesscontrol.acsecuritygroup.itemmasteruiconfig.query",
  url: "/query",
  component: ItemMasterQuery,
};
