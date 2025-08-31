import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { RiskManagementModuleComponent  } from './riskManagementModule.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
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