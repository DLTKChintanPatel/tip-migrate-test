import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { ShopFloorExecutionModuleComponent  } from './shopFloorExecutionModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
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