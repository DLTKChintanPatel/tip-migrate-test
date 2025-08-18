import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { BinLocation } from "./binLocation.component";
import { binLocationState} from './binLocation.state';
import { BinLocationFormViewModule } from "../binLocation/binLocationFormView/binLocationFormView.module";
import { BinLocationListModule } from "../binLocation/binLocationList/binLocationList.module";
import { BinLocationQueryModule } from "../binLocation/binLocationQuery/binLocationQuery.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    BinLocationFormViewModule,
    BinLocationListModule,
    BinLocationQueryModule
  ],
  declarations: [ BinLocation ],
  
})
class BinLocationModule { }

export { BinLocationModule };