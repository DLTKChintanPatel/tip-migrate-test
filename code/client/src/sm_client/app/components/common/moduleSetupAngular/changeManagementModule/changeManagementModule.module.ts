import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { ChangeManagementModuleComponent  } from './changeManagementModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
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