import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";

import { DmTypeCategoryRelation } from './dmTypeCategoryRelation.component';
import { dmTypeCategoryRelationState } from './dmTypeCategoryRelation.state';
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DmCategoryFindFormModule } from "../../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DmCategoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        dmTypeCategoryRelationState
      ]
    }),
  ],
  declarations: [DmTypeCategoryRelation],
  entryComponents: []
})
class DmTypeCategoryRelationModule { }

export { DmTypeCategoryRelationModule };
