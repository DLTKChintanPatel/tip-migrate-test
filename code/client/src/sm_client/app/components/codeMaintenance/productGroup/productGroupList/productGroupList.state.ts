import {Ng2StateDeclaration} from "@uirouter/angular";
import {ProductGroupList} from './productGroupList.component';

export const ProductGroupListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.productgroup.productgrouplist",
  url: "/productgrouplist",
  component: ProductGroupList
}