import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtAssetHistory} from './gtAssetHistory.component';

export const gtAssetHistoryState: Ng2StateDeclaration = {
  name: "app.codemaintenance.gtassethistory",
  url: "/gtassethistory",
  component: GtAssetHistory
};
