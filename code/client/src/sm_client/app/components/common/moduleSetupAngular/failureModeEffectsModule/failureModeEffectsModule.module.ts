import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { FailureModeEffectsModuleComponent  } from './failureModeEffectsModule.component';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        FailureModeEffectsModuleComponent
    ],
    exports: [
        FailureModeEffectsModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class FailureModeEffectsModuleModule { }
export {FailureModeEffectsModuleModule }