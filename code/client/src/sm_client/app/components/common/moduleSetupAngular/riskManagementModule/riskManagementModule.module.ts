import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { RiskManagementModuleComponent  } from './riskManagementModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule],
    declarations: [
        RiskManagementModuleComponent
    ],
    exports: [
        RiskManagementModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class RiskManagementModuleModule { }
export {RiskManagementModuleModule }