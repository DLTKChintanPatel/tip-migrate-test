import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { TrainingManagementModuleComponent  } from './trainingManagementModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule],
    declarations: [
        TrainingManagementModuleComponent
    ],
    exports: [
        TrainingManagementModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class TrainingManagementModuleModule { }
export {TrainingManagementModuleModule }