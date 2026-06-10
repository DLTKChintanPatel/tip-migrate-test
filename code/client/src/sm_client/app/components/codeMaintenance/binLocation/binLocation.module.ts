import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { BinLocation } from "./binLocation.component";
// MIGRATION: State import disabled
// import { binLocationState} from [state file];
import { BinLocationFormViewModule } from "../binLocation/binLocationFormView/binLocationFormView.module";
import { BinlocationlistModule } from "../binLocation/binLocationList/binLocationList.module";
import { BinlocationqueryModule } from './binLocationQuery/binLocationQuery.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        BinLocationFormViewModule,
        BinlocationlistModule,
        BinlocationqueryModule,
        BinLocation
    ],
})
class BinLocationModule { }

export { BinLocationModule };