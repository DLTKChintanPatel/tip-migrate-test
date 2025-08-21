import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { ReceivingInspectionModuleComponent  } from './receivingInspectionModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule],
    declarations: [
        ReceivingInspectionModuleComponent
    ],
    exports: [
        ReceivingInspectionModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ReceivingInspectionModuleModule { }
export {ReceivingInspectionModuleModule }