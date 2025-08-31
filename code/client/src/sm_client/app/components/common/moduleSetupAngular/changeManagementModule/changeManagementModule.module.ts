import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChangeManagementModuleComponent  } from './changeManagementModule.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        ChangeManagementModuleComponent
    ],
    exports: [
        ChangeManagementModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ChangeManagementModuleModule { }
export {ChangeManagementModuleModule }