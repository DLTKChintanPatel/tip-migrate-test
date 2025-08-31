import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { NonConformanceModuleComponent  } from './nonConformanceModule.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        NonConformanceModuleComponent
    ],
    exports: [
        NonConformanceModuleComponent
    ],
})

@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class NonConformanceModuleModule { }
export {NonConformanceModuleModule }