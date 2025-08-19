import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
// MIGRATION: State files will be converted to Angular Router routes
// import { caTypeRelFactoryCodeState } from ...;
import { CaTypeRelFactoryCode } from "./caTypeRelFactoryCode.component";
import { FactoryFindFormModule } from "../../../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    FactoryFindFormModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ CaTypeRelFactoryCode ],
  
})
class CaTypeRelFactoryCodeModule { }

export { CaTypeRelFactoryCodeModule };
