import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductGroupQuery} from './productGroupQuery.component';

export const ProductGroupQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.productgroup.productgroupquery",
  url: "/productgroupquery",
  component: ProductGroupQuery
};