import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { BinLocation } from "./binLocation.component";
import { binLocationState} from './binLocation.state';
import { BinLocationFormViewModule } from "../binLocation/binLocationFormView/binLocationFormView.module";
import { BinLocationListModule } from "../binLocation/binLocationList/binLocationList.module";
import { BinLocationQueryModule } from "../binLocation/binLocationQuery/binLocationQuery.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        binLocationState
      ]
    }),
    BinLocationFormViewModule,
    BinLocationListModule,
    BinLocationQueryModule
  ],
  declarations: [ BinLocation ],
  entryComponents: []
})
class BinLocationModule { }

export { BinLocationModule };