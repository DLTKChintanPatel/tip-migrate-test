import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DxCheckBoxModule } from "devextreme-angular";
import { StatisticalProcessControlModuleComponent  } from './statisticalProcessControlModule.component';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        DxCheckBoxModule,
        StatisticalProcessControlModuleComponent
    ],
    exports: [
        StatisticalProcessControlModuleComponent
    ],
})
class StatisticalProcessControlModuleModule { }
export {StatisticalProcessControlModuleModule }