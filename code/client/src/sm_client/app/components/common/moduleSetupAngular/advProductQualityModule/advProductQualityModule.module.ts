import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { DxCheckBoxModule } from "devextreme-angular";
import { AdvProductQualityModuleComponent  } from './advProductQualityModule.components';

@NgModule({
    imports: [
        CommonModule,
        BrowserModule,
        FormsModule,
        DxCheckBoxModule
    ],
    declarations: [
        AdvProductQualityModuleComponent
    ],
    exports: [
        AdvProductQualityModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class AdvProductQualityModuleModule { }
export {AdvProductQualityModuleModule }