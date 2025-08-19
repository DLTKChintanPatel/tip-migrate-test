import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { DmTypeCategoryRelation } from './dmTypeCategoryRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { dmTypeCategoryRelationState } from ...;
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';
import { DmCategoryFindFormModule } from "../../../common/findFormAngular/dmCategoryFindForm/dmCategoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    DmCategoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [DmTypeCategoryRelation],
  
})
class DmTypeCategoryRelationModule { }

export { DmTypeCategoryRelationModule };
