'use strict';
import {Ng2StateDeclaration} from "@uirouter/angular";
import { ProductGroup } from './productGroup.component'

export const productGroupState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.productgroup",
  url: "/productgroup",
  component: ProductGroup,
  abstract: true
};