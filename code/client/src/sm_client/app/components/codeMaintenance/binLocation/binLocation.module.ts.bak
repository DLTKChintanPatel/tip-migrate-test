import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
import { BinLocation } from "./binLocation.component";
// MIGRATION: State import disabled
// import { binLocationState} from [state file];
import { BinLocationFormViewModule } from "../binLocation/binLocationFormView/binLocationFormView.module";
import { BinLocationListModule } from "../binLocation/binLocationList/binLocationList.module";
import { BinLocationQueryModule } from './binLocationQuery/binLocationQuery.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        BinLocationFormViewModule,
        BinLocationListModule,
        BinLocationQueryModule,
        BinLocation
    ],
})
class BinLocationModule { }

export { BinLocationModule };