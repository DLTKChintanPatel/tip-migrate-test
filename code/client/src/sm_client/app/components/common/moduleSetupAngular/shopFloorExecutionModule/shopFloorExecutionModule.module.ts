import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { ShopFloorExecutionModuleComponent  } from './shopFloorExecutionModule.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        ShopFloorExecutionModuleComponent
    ],
    exports: [
        ShopFloorExecutionModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ShopFloorExecutionModuleModule { }
export {ShopFloorExecutionModuleModule }