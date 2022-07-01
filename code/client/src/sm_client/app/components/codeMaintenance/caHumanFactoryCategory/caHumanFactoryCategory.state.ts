import {Ng2StateDeclaration} from "@uirouter/angular";
import {CaHumanFactoryCategory} from './caHumanFactoryCategory.component';

export const caHumanFactoryCategoryState: Ng2StateDeclaration = { 
  name: "app.cahumanfactorycategory",
  url: "/cahumanfactorycategory",
  component: CaHumanFactoryCategory,
  abstract: true
};