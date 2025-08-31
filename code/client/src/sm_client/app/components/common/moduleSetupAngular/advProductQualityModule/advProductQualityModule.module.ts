import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { AdvProductQualityModuleComponent  } from './advProductQualityModule.components';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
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