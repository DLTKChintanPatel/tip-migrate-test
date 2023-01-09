import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";
import { DevExtremeModule } from "devextreme-angular";
import { GridModule } from "../../../../../../tipBasicComponents/grid/grid.module";
import { caTypeRelFactoryCodeState } from "./caTypeRelFactoryCode.state";
import { CaTypeRelFactoryCode } from "./caTypeRelFactoryCode.component";
import { FactoryFindFormModule } from "../../../../../../common/findFormAngular/factoryFindForm/factoryFindForm.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    DevExtremeModule,
    GridModule,
    FactoryFindFormModule,
    UIRouterModule.forChild({
      states: [
        caTypeRelFactoryCodeState
      ]
    }),
  ],
  declarations: [ CaTypeRelFactoryCode ],
  entryComponents: []
})
class CaTypeRelFactoryCodeModule { }

export { CaTypeRelFactoryCodeModule };
