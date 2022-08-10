import {Ng2StateDeclaration} from "@uirouter/angular";
import {GtOverdueAssets} from './gtOverdueAssets.component';

export const gtOverdueAssetsState: Ng2StateDeclaration = {
  name: "app.codemaintenance.gtoverdueassets",
  url: "/gtoverdueassets",
  component: GtOverdueAssets
};
